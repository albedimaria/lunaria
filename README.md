# Lunaria

**English** · [Español](README.es.md) · [Italiano](README.it.md)

Lunaria is an Android app for one person: the partner of someone with a menstrual cycle. You log her periods, the days you had sex and the mood you notice. Each day the app places her on a scale from 🧸 (cuddles) to 🔥 (something spicier) and gives you one concrete tip.

The app works offline, with no account, server, analytics or AI. Your partner installs nothing.

The app speaks Italian, English and Spanish. It picks the language from the phone's time zone, and you can change it in Settings.

## Install

Lunaria runs on Android phones only. It is not on the Play Store, so you install it from a file. Do this from the phone.

1. **Download the app:** [lunaria-1.3.0.apk](https://github.com/albedimaria/lunaria/releases/download/v1.3.0/lunaria-1.3.0.apk) (114 MB). It is the file attached to [release 1.3.0](https://github.com/albedimaria/lunaria/releases/tag/v1.3.0), the latest one with an app file. Later releases reach the phone as updates.
2. **Open the file** from the browser's download notification, or from the Files app.
3. **Allow the browser to install it.** The first time, Android says that your phone isn't allowed to install unknown apps from this source. Tap **Settings**, turn on **Allow from this source**, go back and tap **Install**. The names can differ a little between phone brands.
4. **If Google Play Protect asks to scan the app,** accept: tap **Scan app** and wait for the result. Play Protect does this with apps it has not seen before. Keep Play Protect on, and if it reports the app as harmful, don't install it: [open an issue](https://github.com/albedimaria/lunaria/issues) with what the message says.
5. **Open Lunaria while you are online.** The first time, version 1.3.0 is in Italian. Leave it open for a minute so it can download the update, close it from the recent apps and open it again: now it is in your language.
6. **Read the page about consent, then answer the one question:** the day her last period started. If you don't remember, tap "I don't remember" and log the next one when it comes.

After installing, you can take the permission back from the browser: Settings → Apps → Special app access → Install unknown apps.

**Updates** arrive on their own. The app downloads them when you open it and applies them the next time you open it. If you already have an earlier version, install the file over it: your data stays.

<p>
  <img src="docs/screenshots/today.png" width="200" alt="Today: the honesty engraving inside a dial of cycle days, the tip of the day and the next three days">
  <img src="docs/screenshots/phase.png" width="200" alt="The sheet that explains the current phase">
  <img src="docs/screenshots/quiz.png" width="200" alt="Question of the day: a multiple-choice question in Today">
  <img src="docs/screenshots/history.png" width="200" alt="History: a year of cycles and ovulation days">
</p>
<p>
  <img src="docs/screenshots/calendar.png" width="200" alt="Calendar with logged, predicted and ovulation days, and a summary of the month">
  <img src="docs/screenshots/insights.png" width="200" alt="What I noticed: cycle regularity and recurring moods">
  <img src="docs/screenshots/stats.png" width="200" alt="Statistics: length of each cycle with its period days">
  <img src="docs/screenshots/report.png" width="200" alt="Cycle report: length, period, forecast, moods and signals">
</p>
<p>
  <img src="docs/screenshots/library.png" width="200" alt="Library: search and the articles on the basics">
  <img src="docs/screenshots/article.png" width="200" alt="An article from the library">
  <img src="docs/screenshots/hormones.png" width="200" alt="Hormone curves over the cycle, with today marked">
</p>

<img src="docs/screenshots/widgets.jpg" width="600" alt="The home-screen widget in two sizes, with the dial, the tip and the thermometer">

*Emulator screenshots with demo data, from the Italian version.*

## Features

- **Today:** a dial with one seed per day of the cycle around the plant of the phase, the thermometer in the top row, and the tip of the day with one line on why it fits the phase. Scroll down to rate the tip and see the next three days. Tap the plant name for a sheet that explains the phase. A bar at the bottom logs a period, sex or a mood.
- **Calendar:** logged periods, ovulation, sex, signals and a mood emoji on each day, with a summary of the month below the grid. Predicted days fade with their probability. Long-press a day to mark or unmark sex. Tap a future day, up to 180 days ahead, for its phase, thermometer, chance of a period and how reliable the forecast is. The month summary suggests the best days for a night out.
- **Her:** a tab with your notes about her (food, flowers, what cheers her up, supplies, important dates), what the app has noticed, the statistics and the history. Some tips use the notes when they exist.
- **Her profile:** five questions to answer together, plus a choice between company and space. On hard days her answers appear in "Today, explained".
- **Library:** 33 articles on periods, pain and conditions, premenstrual symptoms, fertility and contraception, sex, products, sleep, food and movement, with search and bookmarks. It includes a glossary and 16 beliefs checked against the studies. Every article lists its sources and the date of its last revision. No doctor has reviewed the texts. It opens from Her.
- **Question of the day:** a multiple-choice question in Today, from a set of 66. The answer comes with an explanation and a link to the article.
- **Today, explained:** a page that changes with the day of the cycle, with 18 texts in all. It covers what happens in the body, how she might feel, what helps and what comes next, and it adapts to the length of her cycles. It opens from Today.
- **Phases of the cycle:** a guide to read inside the app. Each phase has its own page: what it is, hormones, body, mood, desire where it changes, and when to see a doctor. It opens from Her, from the phase in Today and from any day in the calendar. The facts come from the MSD Manual, the NHS, the US Office on Women's Health and the studies listed in the guide.
- **Hormone curves:** the typical course of FSH, oestrogen, LH and progesterone, stretched to the length of her cycles, with today marked. The app does not measure her hormones. The curves are in the guide and on each phase page.
- **Your tips:** write your own and choose their thermometer band. They join the collection the next day. Mark a tip as done and the app shows her mood on the following day. With enough data it compares those days with the others, as a count.
- **Gift ideas:** note what she mentions. The ideas come back in Today three weeks before an important date.
- **Signals:** cramps, headache, tiredness, restless sleep, bloating, nausea, back pain, sore breasts, acne and food cravings, as chips in the mood sheet and in the day sheet. Each one has a page with causes, usual duration, what helps and when to see a doctor.
- **What I noticed:** cycle regularity, period length, the mood that recurs in each phase, and a cycle that runs longer or shorter than usual. With too little data the screen stays empty.
- **Statistics:** a chart of every cycle's length with its period days and the average.
- **Cycle report:** length, moods, signals and forecast of a finished cycle, compared with the previous ones. It appears in Today during the first three days of a new cycle and opens from Her or from the history.
- **Usual ranges:** a note when cycles fall outside 21 to 35 days or a period lasts more than 7, with the possible reasons and no diagnosis. It stays off with hormonal contraception.
- **What worked:** the tips that went well, grouped by phase.
- **History:** every cycle as a list, with how many days the forecast missed by, or a whole year at a glance.
- **Prediction:** a weighted average of the last 8 cycles, with a margin the app estimates from your own data. With no history it assumes 28 days with 5 of bleeding. It places ovulation 14 days before the next period and shows the fertile window for information.
- **Hormonal contraception:** a switch in Settings that removes ovulation and phases. The thermometer then follows the moods you log.
- **Thermometer:** each phase sets a base value. After 3 complete cycles the app follows your mood history by position in the cycle and by day of the week.
- **Tips:** a fixed collection grouped by thermometer band and phase, with extra ones for Saturday and Sunday. Tips you found useful come back more often, the others less.
- **Notifications:** local, at most 3 a week, planned 45 days ahead and delivered at the time you choose. They cover a change of band, a period due in 2 days with the supplies from your notes, a late period with an "It started" action, an important date 3 days ahead, and gift ideas 14 days before a date. Thermometer notifications carry three mood buttons that save the mood without opening the app. The text names the mood and the tip, never the cycle day or the phase. Settings has a discreet mode, which also hides the mood buttons, and a daily reminder. Both are off by default.
- **Fingerprint lock:** optional, off by default.
- **Widget:** a small version of the dial with the tip and the thermometer, in a square size or a one-row 4×1 size.
- **Languages:** Italian, English and Spanish. The automatic choice follows the time zone (Spanish-speaking countries and Italy), then the language of the phone, then English. It uses no location and no permission.
- **First run:** a page that invites you to talk to her about the app, then one question about when the last period started. If you don't remember, you tap "It started today" when it comes.

Out of scope: partner mode, sync, symptom intensity, basal temperature, iOS and the Play Store.

## Look

The direction is a botanical nocturne in ink black, ochre and lunaria violet. In the middle of Today sits an engraving of the plant for the current phase: poppy, honesty (*Lunaria*), belladonna, mandrake and monkshood. A ring of seeds, one per day of the cycle, circles it and marks today. The thermometer runs as seven ochre seeds between 🧸 and 🔥 in the top row. Titles and tips use IM Fell English, the name uses its small-caps cut, and small text and numbers use Libre Caslon Text.

The engravings are public-domain plates from Wikimedia Commons, recoloured in ochre:

- Hermann Adolph Köhler, *Köhler's Medizinal-Pflanzen* (1887)
- Hendrik Witte, *Flora* (1868)

[CREDITS.md](CREDITS.md) lists each plate and font with its source and license.

## Stack

- Expo SDK 58, TypeScript, expo-router
- expo-sqlite for storage
- expo-notifications for local notifications
- expo-local-authentication and expo-haptics
- react-native-android-widget
- EAS Build, and EAS Update through expo-updates with a fingerprint runtime version

The domain logic (prediction, phase, thermometer, insights, anomalies, tip selection, notification plan, backup rotation) lives in `src/domain/` as plain TypeScript with Jest tests.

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

Your data stays on the phone, in a local SQLite database. The app makes no network requests apart from expo-updates checking for a new bundle. Every week the app saves a copy on the phone and keeps the last 4; you restore one from Settings. To move to a new phone, export a JSON file from Settings and import it there. The file includes notes, signals, her profile, bookmarks and quiz answers, and the app still imports files from earlier versions. **Delete all data** in Settings clears the app and its weekly copies.

## License

MIT. See [LICENSE](LICENSE).
