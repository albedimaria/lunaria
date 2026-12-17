# Lunaria

Lunaria is an Android app for one person: the partner of someone with a menstrual cycle. You log her periods, the days you had sex and the mood you notice. Each day the app places her on a scale from 🧸 (cuddles) to 🔥 (something spicier) and gives you one concrete tip.

The app works offline, with no account, server, analytics or AI. Your partner installs nothing.

The interface is in Italian. Download the APK from [Releases](https://github.com/albedimaria/lunaria/releases).

![Mock of the Today, Calendar and Mood screens](docs/mock-notturno.png)

*Design mock from `design/notturno.html`. Emulator screenshots will replace it.*

## Features

- **Today:** the thermometer, the tip of the day with 👍/👎, the phase, the cycle day and a countdown to the next period. Quick buttons log a period, sex or a mood.
- **Calendar:** logged and predicted periods, ovulation, sex and a mood emoji on each day. Long-press a day to mark or unmark sex.
- **Prediction:** the average length of the last 6 cycles. With no history the app assumes 28 days with 5 of bleeding, and it shows ±2 days of uncertainty until you have logged 3 cycles. It places ovulation 14 days before the next period. The app shows the fertile window for information.
- **Thermometer:** each phase sets a base value. The moods you logged on the same cycle day in past cycles pull it up or down.
- **Tips:** about 80 fixed tips, grouped by thermometer band and phase. Tips you rate 👍 come back more often, tips you rate 👎 less.
- **Notifications:** local, at most 2 or 3 a week. They cover a change of band, a period due in 2 days, and a late period with an "It started" action. The text names the mood and the tip, never the cycle day or the phase. A discreet mode and a daily reminder sit in Settings, off by default.
- **Fingerprint lock:** optional, off by default.
- **Widget:** the thermometer and the tip on your home screen.
- **First run:** one question about when the last period started. If you don't remember, you tap "It started today" when it comes.

Out of scope: partner mode, sync, symptoms, basal temperature, contraception, iOS and the Play Store.

## Look

The direction is a botanical nocturne in ink black, ochre and lunaria violet. A medallion in the middle of Today holds an engraving of the plant for the current phase: poppy, honesty (*Lunaria*), belladonna, mandrake and monkshood. Five ochre seeds on its lower arc mark the thermometer. Plant names and tips use IM Fell English; the interface uses Figtree.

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

The domain logic (prediction, phase, thermometer, tip selection, notification plan) lives in `src/domain/` as plain TypeScript with Jest tests.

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

Your data stays on the phone, in a local SQLite database. The app makes no network requests apart from expo-updates checking for a new bundle. To back up, export a JSON file from Settings and import it on the new phone.

## License

MIT. See [LICENSE](LICENSE).
