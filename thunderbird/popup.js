"use strict";

const api = globalThis.messenger || globalThis.browser;
const $ = (id) => document.getElementById(id);
let current = CATEGORIES[0];
let composeTabId = null; // set when the popup is opened from a compose window

function personalize(text, name) {
  const n = name.trim();
  if (n) return text.split("{name}").join(n);
  return text
    .replace(/,\s*\{name\}/g, "")
    .replace(/\{name\},?\s*/g, "")
    .replace(/\s+([!.,:])/g, "$1")
    .replace(/^\s*([a-z])/, (m, c) => c.toUpperCase())
    .replace(/([!.?]\s+)([a-z])/g, (m, p, c) => p + c.toUpperCase());
}

function subjectFor(name) {
  const n = name.trim();
  return n ? `Happy Birthday, ${n}! 🎂` : "Happy Birthday! 🎂";
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied!");
  } catch (e) {
    toast("Could not copy");
  }
}

/* Insert the wish at the top of the message being written. */
async function insertIntoCompose(text, name) {
  const details = await api.compose.getComposeDetails(composeTabId);
  const update = {};
  if (details.isPlainText) {
    const old = details.plainTextBody || "";
    update.plainTextBody = text + (old.trim() ? "\n\n" + old : "\n");
  } else {
    const doc = new DOMParser().parseFromString(details.body || "<html><body></body></html>", "text/html");
    const p = doc.createElement("p");
    p.textContent = text;
    doc.body.insertBefore(p, doc.body.firstChild);
    update.body = "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
  }
  if (!details.subject || !details.subject.trim()) update.subject = subjectFor(name);
  await api.compose.setComposeDetails(composeTabId, update);
  toast("Inserted into your email");
}

/* Open a new email with the wish already written. */
async function startEmail(text, name) {
  await api.compose.beginNew({ subject: subjectFor(name), plainTextBody: text + "\n" });
  window.close();
}

function renderChips() {
  const box = $("cats");
  box.textContent = "";
  for (const cat of CATEGORIES) {
    const b = document.createElement("button");
    b.className = "chip" + (cat === current ? " active" : "");
    b.textContent = cat.label;
    b.addEventListener("click", () => {
      current = cat;
      api.storage.local.set({ lastCategory: cat.id });
      renderChips();
      renderWishes();
    });
    box.appendChild(b);
  }
}

function makeButton(label, cls, onClick) {
  const b = document.createElement("button");
  b.className = cls;
  b.textContent = label;
  b.addEventListener("click", onClick);
  return b;
}

function renderWishes(highlightIndex) {
  const list = $("list");
  list.textContent = "";
  current.wishes.forEach((w, i) => {
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.textContent = personalize(w, $("name").value);
    const actions = document.createElement("div");
    actions.className = "actions";
    const text = () => personalize(w, $("name").value);
    const name = () => $("name").value;
    if (composeTabId !== null) {
      actions.appendChild(makeButton("Insert", "copy", () =>
        insertIntoCompose(text(), name()).catch(() => toast("Could not insert"))));
    } else {
      actions.appendChild(makeButton("Email", "copy", () =>
        startEmail(text(), name()).catch(() => toast("Could not open email"))));
    }
    actions.appendChild(makeButton("Copy", "del", () => copyText(text())));
    li.append(p, actions);
    if (i === highlightIndex) li.classList.add("flash");
    list.appendChild(li);
  });
  const more = $("more");
  more.href = current.more;
  more.textContent = current.more === SITE
    ? "More birthday wishes on happybirthdaywishes.my →"
    : `More birthday wishes for ${current.label.toLowerCase()} →`;
  if (highlightIndex !== undefined) list.children[highlightIndex].scrollIntoView({ block: "nearest" });
}

/* ---------- Reminders ---------- */

function nextOccurrence(month, day) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let d = new Date(now.getFullYear(), month - 1, day);
  if (d < today) d = new Date(now.getFullYear() + 1, month - 1, day);
  return Math.round((d - today) / 86400000);
}

async function loadReminders() {
  const { reminders = [] } = await api.storage.local.get("reminders");
  return reminders;
}

async function renderReminders() {
  const reminders = await loadReminders();
  reminders.sort((a, b) => nextOccurrence(a.month, a.day) - nextOccurrence(b.month, b.day));
  const list = $("r-list");
  list.textContent = "";
  $("r-empty").style.display = reminders.length ? "none" : "block";
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  for (const r of reminders) {
    const li = document.createElement("li");
    const p = document.createElement("p");
    const days = nextOccurrence(r.month, r.day);
    p.textContent = r.name;
    const when = document.createElement("span");
    when.className = "when";
    when.textContent = `${r.day} ${months[r.month - 1]} · ` +
      (days === 0 ? "Today! 🎉" : days === 1 ? "Tomorrow" : `in ${days} days`);
    p.appendChild(when);
    const del = makeButton("Remove", "del", async () => {
      const all = await loadReminders();
      await api.storage.local.set({ reminders: all.filter((x) => x.id !== r.id) });
      renderReminders();
    });
    li.append(p, del);
    list.appendChild(li);
  }
}

$("add-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = $("r-name").value.trim();
  const val = $("r-date").value;
  if (!name || !val) return;
  const [, m, d] = val.split("-").map(Number);
  const reminders = await loadReminders();
  reminders.push({ id: Date.now().toString(36), name, month: m, day: d });
  await api.storage.local.set({ reminders });
  $("r-name").value = "";
  $("r-date").value = "";
  toast("Birthday saved");
  renderReminders();
});

/* ---------- Tabs & init ---------- */

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    $("tab-" + tab.dataset.tab).classList.add("active");
  });
});

$("name").addEventListener("input", () => {
  api.storage.local.set({ lastName: $("name").value });
  renderWishes();
});

$("random").addEventListener("click", () => {
  current = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  const i = Math.floor(Math.random() * current.wishes.length);
  renderChips();
  renderWishes(i);
});

(async function init() {
  try {
    const [tab] = await api.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.type === "messageCompose") composeTabId = tab.id;
  } catch (e) { /* not in a compose window */ }
  $("mode-hint").textContent = composeTabId !== null
    ? "Pick a wish and press Insert to add it to your email."
    : "Pick a wish and press Email to start a birthday email.";
  const { lastCategory, lastName = "" } = await api.storage.local.get(["lastCategory", "lastName"]);
  current = CATEGORIES.find((c) => c.id === lastCategory) || CATEGORIES[0];
  $("name").value = lastName;
  renderChips();
  renderWishes();
  renderReminders();
})();
