# Lunaria

Lunaria is an Android app for one person: the partner of someone with a menstrual cycle. You log her periods, the days you had sex and the mood you notice. Each day the app places her on a scale from 🧸 (cuddles) to 🔥 (something spicier) and gives you one concrete tip.

The app works offline, with no account, server, analytics or AI. Your partner installs nothing.

The interface is in Italian. Download the APK from [Releases](https://github.com/albedimaria/lunaria/releases).

<p>
  <img src="docs/screenshots/today.png" width="200" alt="Today: the mandrake medallion, the thermometer seeds and the tip of the day">
  <img src="docs/screenshots/calendar.png" width="200" alt="Calendar with logged, predicted and ovulation days">
  <img src="docs/screenshots/insights.png" width="200" alt="What I noticed: cycle regularity and recurring moods">
  <img src="docs/screenshots/stats.png" width="200" alt="Statistics: length of each cycle with its period days">
</p>

*Emulator screenshots with demo data.*

## Features

- **Today:** the thermometer, the tip of the day with 👍/👎 and one line on why it fits the phase, the cycle day and a countdown to the next period. Quick buttons log a period, sex or a mood.
- **Calendar:** logged periods, ovulation, sex and a mood emoji on each day. Predicted days fade with their probability. Long-press a day to mark or unmark sex.
- **Prediction:** a weighted average of the last 8 cycles, with a margin the app estimates from your own data. With no history it assumes 28 days with 5 of bleeding. It places ovulation 14 days before the next period and shows the fertile window for information.
- **Thermometer:** each phase sets a base value. After 3 complete cycles the app follows your mood history by position in the cycle and by day of the week.
- **What I noticed:** cycle regularity, period length and the mood that recurs in each phase. With too little data the screen stays empty.
- **Statistics:** a chart of every cycle's length with its period days and the average.
- **Notes about her:** food, flowers, what cheers her up, supplies, important dates. Some tips use them when they exist.
- **Tips:** a fixed collection grouped by thermometer band and phase, with extra ones for Saturday and Sunday. Tips you rate 👍 come back more often, tips you rate 👎 less.
- **Notifications:** local, at most 3 a week. They cover a change of band, a period due in 2 days with the supplies from your notes, and a late period with an "It started" action. Thermometer notifications carry three mood buttons. The text names the mood and the tip, never the cycle day or the phase. Settings has a discreet mode, which also hides the mood buttons, and a daily reminder. Both are off by default.
- **Fingerprint lock:** optional, off by default.
- **Widget:** the thermometer and the tip on your home screen.
- **First run:** one question about when the last period started. If you don't remember, you tap "It started today" when it comes.

Out of scope: partner mode, sync, symptoms, basal temperature, contraception, iOS and the Play Store.

## Look

The direction is a botanical nocturne in ink black, ochre and lunaria violet. A medallion in the middle of Today holds an engraving of the plant for the current phase: poppy, honesty (*Lunaria*), belladonna, mandrake and monkshood. Seven ochre seeds on its lower arc mark the thermometer, from 🧸 on the left to 🔥 on the right. The whole interface is set in IM Fell English, with the small-caps cut for the name.

The engravings are public-domain plates from Wikimedia Commons, recoloured in ochre:

- Hermann Adolph Köhler, *Köhler's Medizinal-Pflanzen* (1887)
- Hendrik Witte, *Flora* (1868)

[CREDITS.md](CREDITS.md) lists each plate with its source.

## Stack

- Expo SDK 58, TypeScript, expo-router
- expo-sqlite for storage
- expo-notifications for local notifications
- expo-local-authentication and expo-haptics
- react-native-android-widget
- EAS Build, and EAS Update through expo-updates with a fingerprint runtime version

The domain logic (prediction, phase, thermometer, insights, tip selection, notification plan, backup rotation) lives in `src/domain/` as plain TypeScript with Jest tests.

## Build

You need Node 22, an Expo account and `eas-cli`.

```sh
npm install
npx tsc --noEmit
npx jest
eas build -p android --profile preview
```

The `preview` profile produces an APK you install directly, and that APK follows the `production` update channel. Prebuilt APKs go on the [Releases](https://github.com/albedimaria/lunaria/releases) page.

## Updates

Changes to JavaScript, text, tips, images and styles ship over the air:

```sh
eas update --branch production --message "what changed"
```

The phone downloads the update when you open the app and applies it the next time you open it. You need a new APK only when native code changes: a new native module, a permission or an SDK upgrade.

EAS manages the signing key. Keep the same key for every build: a new one forces an uninstall and wipes the data.

## Privacy

Your data stays on the phone, in a local SQLite database. The app makes no network requests apart from expo-updates checking for a new bundle. Every week the app saves a copy on the phone and keeps the last 4; you restore one from Settings. To move to a new phone, export a JSON file from Settings and import it there. Version 2 files include your notes, and the app still imports version 1 files.

## License

MIT. See [LICENSE](LICENSE).
