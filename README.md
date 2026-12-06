# 🎂 Birthday Wish Helper

A small, privacy-friendly browser extension that helps you write birthday messages. Pick a ready-made wish, type the person's name once, and copy it (or drop it into an email) with a single click. It can also remind you of birthdays one day before and on the day.

Wishes and ideas come from **[Happy Birthday Wishes](https://happybirthdaywishes.my/)**, a collection of birthday messages for friends, family and loved ones.

![Birthday Wish Helper popup](screenshots/screenshot-1-wishes.png)

## Features

- 48 original birthday wishes in 8 groups: Friend, Brother, Sister, Husband, Wife, Mom, Dad and Funny
- Type a name once and it appears in every wish
- One-click copy, ready to paste into WhatsApp, Facebook, email or a card
- "Random wish" button for when you can't decide
- Birthday reminders with a notification one day before and on the day
- **Thunderbird version:** insert a wish straight into the email you're writing, or start a ready-written birthday email
- No tracking, no analytics, no account. Everything is stored locally in your browser.

![Birthday reminders](screenshots/screenshot-3-reminders.png)

## Get it

- **Microsoft Edge:** [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/birthday-wish-helper/onaabmifhihohphddabmmfeemicdhemk)
- **Thunderbird:** [Thunderbird Add-ons](https://addons.thunderbird.net/en-US/thunderbird/addon/birthday-wish-helper-tb/)
- **Firefox, Opera, Whale:** in store review
- **Chrome, Brave, Vivaldi:** install from source (see below)

## Which folder is for which browser

| Folder | Works in | Manifest |
|---|---|---|
| [`firefox/`](firefox) | Firefox 140+ | MV3, `browser.*` API |
| [`chromium/`](chromium) | Chrome, Edge, Opera, Brave, Vivaldi, Whale | MV3, service worker |
| [`thunderbird/`](thunderbird) | Thunderbird 128+ | MV2 MailExtension with `compose_action` |

![Thunderbird compose button](screenshots/screenshot-tb-1-insert.png)

## Install from source

**Firefox:** open `about:debugging` → This Firefox → Load Temporary Add-on → choose `firefox/manifest.json`.

**Chrome / Edge / Opera / Brave:** open the extensions page → turn on Developer mode → Load unpacked → choose the `chromium/` folder.

**Thunderbird:** Tools → Developer Tools → Debug Add-ons → Load Temporary Add-on → choose `thunderbird/manifest.json`.

## Permissions

| Permission | Why |
|---|---|
| `storage` | Saves your reminders and last-used settings locally |
| `alarms` | Checks your saved birthdays every few hours |
| `notifications` | Shows the birthday reminder |
| `clipboardWrite` | The Copy button |
| `compose` (Thunderbird only) | Inserts a wish into the email you're writing |

## More birthday wishes

Looking for longer messages, quotes or wishes for a specific person? Visit **[happybirthdaywishes.my](https://happybirthdaywishes.my/)**:

- [Birthday wishes for a friend](https://happybirthdaywishes.my/happy-birthday-wishes-for-friend/)
- [Birthday wishes for a brother](https://happybirthdaywishes.my/happy-birthday-wishes-for-brother/)
- [Birthday wishes for a sister](https://happybirthdaywishes.my/happy-birthday-wishes-for-sister/)
- [Birthday wishes for a husband](https://happybirthdaywishes.my/happy-birthday-wishes-for-husband/)
- [Birthday wishes for a wife](https://happybirthdaywishes.my/happy-birthday-wishes-for-wife/)

## License

[MIT](LICENSE)
