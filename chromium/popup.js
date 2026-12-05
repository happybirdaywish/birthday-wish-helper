"use strict";
const browser = globalThis.browser || globalThis.chrome;

const $ = (id) => document.getElementById(id);
let current = CATEGORIES[0];

function personalize(text, name) {
  const n = name.trim();
  if (n) return text.split("{name}").join(n);
  // No name typed: drop the placeholder and tidy punctuation.
  return text
    .replace(/,\s*\{name\}/g, "")
    .replace(/\{name\},?\s*/g, "")
    .replace(/\s+([!.,:])/g, "$1")
    .replace(/^\s*([a-z])/, (m, c) => c.toUpperCase())
    .replace(/([!.?]\s+)([a-z])/g, (m, p, c) => p + c.toUpperCase());
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1300);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied!");
  } catch (e) {
    toast("Could not copy");
  }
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
      browser.storage.local.set({ lastCategory: cat.id });
      renderChips();
      renderWishes();
    });
    box.appendChild(b);
  }
}

function renderWishes(highlightIndex) {
  const list = $("list");
  const name = $("name").value;
  list.textContent = "";
  current.wishes.forEach((w, i) => {
    const li = document.createElement("li");
    const p = document.createElement("p");
    const text = personalize(w, name);
    p.textContent = text;
    const btn = document.createElement("button");
    btn.className = "copy";
    btn.textContent = "Copy";
    btn.addEventListener("click", () => copyText(personalize(w, $("name").value)));
    li.append(p, btn);
    if (i === highlightIndex) li.classList.add("flash");
    list.appendChild(li);
  });
  const more = $("more");
  more.href = current.more;
  more.textContent = current.more === SITE
    ? "More birthday wishes on happybirthdaywishes.my →"
    : `More birthday wishes for ${current.label.toLowerCase()} →`;
  if (highlightIndex !== undefined) {
    list.children[highlightIndex].scrollIntoView({ block: "nearest" });
  }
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
  const { reminders = [] } = await browser.storage.local.get("reminders");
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
    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "Remove";
    del.addEventListener("click", async () => {
      const all = await loadReminders();
      await browser.storage.local.set({ reminders: all.filter((x) => x.id !== r.id) });
      renderReminders();
    });
    li.append(p, del);
    list.appendChild(li);
  }
}

$("add-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = $("r-name").value.trim();
  const val = $("r-date").value; // YYYY-MM-DD
  if (!name || !val) return;
  const [, m, d] = val.split("-").map(Number);
  const reminders = await loadReminders();
  reminders.push({ id: Date.now().toString(36), name, month: m, day: d });
  await browser.storage.local.set({ reminders });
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
  browser.storage.local.set({ lastName: $("name").value });
  renderWishes();
});

$("random").addEventListener("click", () => {
  current = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  const i = Math.floor(Math.random() * current.wishes.length);
  renderChips();
  renderWishes(i);
});

(async function init() {
  const { lastCategory, lastName = "" } = await browser.storage.local.get(["lastCategory", "lastName"]);
  current = CATEGORIES.find((c) => c.id === lastCategory) || CATEGORIES[0];
  $("name").value = lastName;
  renderChips();
  renderWishes();
  renderReminders();
})();
