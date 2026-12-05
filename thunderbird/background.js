"use strict";

// Checks saved birthdays a few times a day and notifies once per birthday
// (one day before and on the day). Clicking a notification opens a new
// birthday email. Nothing leaves the device.

const api = globalThis.messenger || globalThis.browser;
const ALARM = "birthday-check";

function daysUntil(month, day) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let d = new Date(now.getFullYear(), month - 1, day);
  if (d < today) d = new Date(now.getFullYear() + 1, month - 1, day);
  return Math.round((d - today) / 86400000);
}

function ensureAlarm() {
  api.alarms.get(ALARM).then((a) => {
    if (!a) api.alarms.create(ALARM, { delayInMinutes: 1, periodInMinutes: 240 });
  });
}

async function checkBirthdays() {
  const { reminders = [], notified = {} } = await api.storage.local.get(["reminders", "notified"]);
  const year = new Date().getFullYear();
  let changed = false;

  for (const r of reminders) {
    const days = daysUntil(r.month, r.day);
    if (days > 1) continue;
    const key = `${r.id}-${year}-${days}`;
    if (notified[key]) continue;
    api.notifications.create(key, {
      type: "basic",
      iconUrl: api.runtime.getURL("icons/icon-96.png"),
      title: days === 0 ? `🎉 It's ${r.name}'s birthday today!` : `🎂 ${r.name}'s birthday is tomorrow`,
      message: "Click here to start a birthday email."
    });
    notified[key] = true;
    changed = true;
  }

  if (changed) {
    for (const k of Object.keys(notified)) {
      if (!k.includes(`-${year}-`)) delete notified[k];
    }
    await api.storage.local.set({ notified });
  }
}

api.notifications.onClicked.addListener(async (key) => {
  const id = key.split("-")[0];
  const { reminders = [] } = await api.storage.local.get("reminders");
  const r = reminders.find((x) => x.id === id);
  const name = r ? r.name : "";
  api.compose.beginNew({
    subject: name ? `Happy Birthday, ${name}! 🎂` : "Happy Birthday! 🎂",
    plainTextBody: name
      ? `Happy birthday, ${name}! Wishing you a wonderful day and a great year ahead.\n`
      : "Happy birthday! Wishing you a wonderful day and a great year ahead.\n"
  });
});

api.runtime.onInstalled.addListener(ensureAlarm);
api.runtime.onStartup.addListener(ensureAlarm);
ensureAlarm();

api.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM) checkBirthdays();
});

api.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.reminders) checkBirthdays();
});
