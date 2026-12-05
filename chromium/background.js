"use strict";
const browser = globalThis.browser || globalThis.chrome;

// Checks saved birthdays a few times a day and notifies once per birthday
// (one day before and on the day). Nothing leaves the browser.

const ALARM = "birthday-check";

function daysUntil(month, day) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let d = new Date(now.getFullYear(), month - 1, day);
  if (d < today) d = new Date(now.getFullYear() + 1, month - 1, day);
  return Math.round((d - today) / 86400000);
}

async function checkBirthdays() {
  const { reminders = [], notified = {} } = await browser.storage.local.get(["reminders", "notified"]);
  const year = new Date().getFullYear();
  let changed = false;

  for (const r of reminders) {
    const days = daysUntil(r.month, r.day);
    if (days > 1) continue;
    const key = `${r.id}-${year}-${days}`;
    if (notified[key]) continue;

    browser.notifications.create(key, {
      type: "basic",
      iconUrl: browser.runtime.getURL("icons/icon-96.png"),
      title: days === 0 ? `🎉 It's ${r.name}'s birthday today!` : `🎂 ${r.name}'s birthday is tomorrow`,
      message: "Open Birthday Wish Helper to pick a wish and copy it in one click."
    });
    notified[key] = true;
    changed = true;
  }

  if (changed) {
    // Keep only this year's keys so storage stays small.
    for (const k of Object.keys(notified)) {
      if (!k.includes(`-${year}-`)) delete notified[k];
    }
    await browser.storage.local.set({ notified });
  }
}

browser.runtime.onInstalled.addListener(() => {
  browser.alarms.create(ALARM, { delayInMinutes: 1, periodInMinutes: 240 });
});

browser.runtime.onStartup.addListener(() => {
  browser.alarms.create(ALARM, { delayInMinutes: 1, periodInMinutes: 240 });
});

browser.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM) checkBirthdays();
});

browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.reminders) checkBirthdays();
});

// Make sure the alarm exists whenever the service worker starts.
browser.alarms.get(ALARM).then((a) => {
  if (!a) browser.alarms.create(ALARM, { delayInMinutes: 1, periodInMinutes: 240 });
});
