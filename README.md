# Lunaria

App Android personale per chi segue il ciclo della propria compagna. Ogni giorno mostra un termometro da 🧸 coccole a 🔥 piccante, la pianta della fase e un consiglio concreto.

- Un solo utente, dati solo sul telefono (SQLite), nessun account, nessuna analytics.
- Backup con export e import di un file JSON.
- Notifiche locali, al massimo tre a settimana.
- Widget per la schermata Home.

## Sviluppo

```
npm install
npx tsc --noEmit
npx jest
npx expo-doctor
maestro test .maestro/
```

La logica sta in `src/domain/` (TypeScript puro, coperto da test). La specifica è in `SPEC.md`.

## Build

- APK: `eas build -p android --profile preview`
- Aggiornamenti OTA: `eas update --branch production --message "..."`

Le incisioni vengono da tavole botaniche di pubblico dominio: vedi `CREDITS.md`.

## Licenza

MIT
