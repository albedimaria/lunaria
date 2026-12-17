# Lunaria

App Android (Expo, TypeScript) personale e open source (MIT). La specifica completa è in `SPEC.md`: leggila sempre per prima.

## Prima di toccare la UI
- Leggi `refs/NOTES.md`.
- Apri `design/notturno.html`: è il riferimento visivo approvato.
- Ogni testo che l'utente legge passa da `/stop-slop` e dalle regole copy del CLAUDE.md globale.

## Check (pass bar)
```
npx tsc --noEmit
npx jest
npx expo-doctor
maestro test .maestro/
```

## Build e aggiornamenti
- **APK:** `eas build -p android --profile preview`. Solo dopo il «vai» di Alberto, perché il piano free ha 15 build al mese.
- **OTA:** `eas update --branch production --message "<cosa cambia>"`. Basta per le modifiche a JS, testi e asset.
- **Codice nativo** (modulo nuovo, permesso, SDK): serve un APK nuovo. Avvisa Alberto prima di aggiungere una dipendenza nativa.
- **Chiave di firma:** sempre la stessa, gestita da EAS. Se cambia, l'app va disinstallata e i dati si perdono.

## Regole
- La logica di dominio sta in `src/domain/`: TypeScript puro, senza import di React Native, coperto da test.
- I dati restano sul telefono: niente rete, a parte i controlli di expo-updates. Niente analytics.
- Il push è libero. Mai `--force`, mai segreti nel diff.
