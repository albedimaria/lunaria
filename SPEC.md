# Lunaria

## Obiettivo
App Android personale, gratuita e open source (MIT), per un solo utente: Alberto inserisce i dati del ciclo della sua ragazza e l'app gli dice ogni giorno se lei ha più bisogno di coccole o di qualcosa di più piccante, con un consiglio concreto.

## Decisioni prese (dal grilling del 2026-12-17)
- **Un solo utente, solo lato partner.** Lei non usa l'app: niente modalità partner, niente sync, niente account. È la differenza rispetto a Flo for Partners.
- **Android + Expo** (ultimo SDK stabile, TypeScript, expo-router). APK installato direttamente con `eas build -p android --profile preview`. Niente Play Store, niente iOS.
- **Dati solo sul telefono** (expo-sqlite). Nessun server, nessun cloud, nessuna analytics. Backup = export/import di un file JSON.
- **Cosa si registra:**
  - inizio del ciclo, e la fine se la si conosce;
  - rapporti (solo la data: sono sempre protetti, nessun campo "protetto");
  - umore osservato, scelto tra 6 emoji fisse e senza testo libero: serena, stanca, nervosa, giù, affettuosa, piccante 🔥;
  - voto 👍/👎 al consiglio del giorno.
- **Fuori:** intensità dei sintomi, temperatura basale, test di ovulazione. I segnali sono dieci (vedi le funzioni della 1.8) e si segnano senza intensità né orario. Lo scopo è capire se oggi servono coccole o qualcosa di più forte.
- **Previsione:** durata media degli ultimi 6 cicli; senza storico vale il default di 28 giorni, con 5 di mestruazione. Mostra ±2 giorni di incertezza finché ci sono meno di 3 cicli. Ovulazione stimata 14 giorni prima del ciclo previsto. Finestra fertile solo informativa.
- **Primo avvio:** la pagina sul consenso (dalla 1.9), poi una sola domanda, «Quando è iniziato l'ultimo ciclo?», con un calendario e il pulsante «Non ricordo». Con «Non ricordo» la Home mostra solo un pulsante grande, «Il ciclo è iniziato oggi», e tutto parte dal giorno 1.
- **Termometro 🧸 coccole ↔ 🔥 piccante.** Si usa il fuoco, mai il peperoncino.
  - **Base per fase:** il valore parte dalla fase.

    | Fase | Termometro |
    |---|---|
    | Mestruale | coccole |
    | Follicolare | in salita |
    | Ovulazione ±2 giorni | piccante |
    | Inizio luteale | neutro |
    | Ultimi 5-7 giorni prima del ciclo | coccole |

  - **Correzione:** si sposta verso la media degli umori segnati nello stesso giorno del ciclo nei cicli passati.
- **Consiglio del giorno:** una raccolta fissa di circa 80 consigli, divisi per fascia del termometro e per fase, in `src/content/tips.ts` (testi inglesi e spagnoli in `tips.en.ts` e `tips.es.ts`). Funziona offline, senza AI. I consigli con 👍 tornano più spesso, quelli con 👎 meno.
- **Notifiche locali** (expo-notifications), mai più di 2-3 a settimana:
  - cambio di fascia del termometro;
  - ciclo in arrivo, 2 giorni prima;
  - ciclo in ritardo, dal giorno dopo la previsione, con l'azione «È arrivato» direttamente dalla notifica.

  Il testo contiene solo umore e consiglio, mai il giorno o la fase. Testo in chiaro di default. La versione discreta («Nuovo aggiornamento») e la notifica giornaliera sono opzioni nelle impostazioni, spente di default.
- **Lingue:** italiano, inglese e spagnolo (Colombia, «tú»). L'italiano è il testo di riferimento, le altre due sono adattamenti.
  - **Automatica:** decide il fuso orario del telefono, senza GPS, permessi o rete. Italia → italiano, paesi ispanofoni → spagnolo. Altrove vale la lingua del telefono, se è tra le tre, altrimenti l'inglese.
  - **Manuale:** la voce Lingua in Impostazioni prevale sull'automatica. Il cambio vale subito, anche per notifiche e widget.
  - **Testi:** un catalogo per lingua in `src/content/` (`it.ts`, `en.ts`, `es.ts`). Dati e backup contengono solo identificativi, uguali in ogni lingua.
- **Funzioni della 1.6** (2026-12-22):
  - **Scegli il giorno:** nel Calendario un giorno futuro (fino a 180) mostra fase, termometro, probabilità del ciclo e affidabilità. Il mese suggerisce i giorni per un'uscita.
  - **Fasi del ciclo:** guida completa in `src/content/guide.*.ts`, schermate `/cycle` e `/phase`. I fatti medici vengono dalle fonti in `SOURCES`: chi cambia un testo controlla la fonte. Con un contraccettivo ormonale la guida resta leggibile, senza i giorni stimati.
  - **Consigli tuoi e idee regalo:** stanno in `notes`. Un consiglio nuovo entra dal giorno dopo. La notifica dei regali arriva 14 giorni prima e non nomina l'idea.
  - **Contraccettivo ormonale:** niente ovulazione né fasi, base del termometro al centro.
  - **Previsto e reale:** l'errore di ogni previsione, calcolato con i soli cicli precedenti.
  - **Consigli seguiti:** tabella `done`. Il confronto con l'umore del giorno dopo è un conteggio, senza affermare una causa.
- **Funzioni della 1.7, «capire il giorno»** (2026-12-29):
  - **Oggi, spiegato** (`/day`, primo blocco sotto la prima schermata di Oggi): 18 momenti in `src/domain/moment.ts`, testi in `src/content/explain.*.ts`. La mestruazione conta i giorni, la prima metà si divide in proporzione alla durata, il resto si conta dall'ovulazione stimata. Il ritardo comincia due giorni dopo l'ultimo giorno previsto e cambia testo dopo una settimana. Con un contraccettivo ormonale valgono solo tre momenti, senza fasi naturali.
  - **Curva degli ormoni** (in `/cycle` e `/phase`): `src/domain/hormones.ts`. Quattro curve con scala propria sullo stesso asse dei giorni. I tempi dei picchi e le altezze di estrogeni e progesterone vengono dalle fonti nel file, le altezze di FSH e LH sono schematiche. Oggi non si segna in ritardo o con un contraccettivo ormonale. In `/phase` la curva manca con un contraccettivo ormonale.
  - **Segnali spiegati** (`/signal`): cause, durata, che cosa aiuta, quando sentire un medico. Si aprono da `/cycle` e, se segnati oggi, da `/day`. Fonti in `SIGNAL_SOURCES`, data di revisione in `REVISED`.
- **Funzioni della 1.8, «biblioteca», e della 1.9, «capire lei»** (2026-12-29, un solo rilascio):
  - **Cinque segnali nuovi:** nausea, mal di schiena, seno dolente, acne, voglie di cibo. Entrano in storico, statistiche, resoconti e backup, e ognuno ha la sua scheda. **Peso nel termometro: zero** (`SIGNAL_PULL`). I primi cinque hanno un peso scelto a mano per descrivere le energie di un giorno; per questi non c'è una fonte che dica quanto incidano, e nausea o acne possono non dire niente su quanta vicinanza lei desideri. Si potrà rivedere quando i suoi umori mostreranno un legame.
  - **Biblioteca** (`/library`, `/topic`, `/article`, da Lei): 33 articoli in 9 argomenti. Struttura e ricerca in `src/domain/library.ts`, testi in `src/content/library.*.ts`. Le fonti stanno in `LIBRARY_SOURCES`, uguali in ogni lingua, e la data in `LIBRARY_REVISED`: chi cambia un testo controlla la fonte e aggiorna la data. La ricerca ignora accenti e maiuscole e vuole tutte le parole. I segnalibri hanno una tabella propria.
  - **La domanda di oggi** (in Oggi): 66 domande in `src/content/quiz.*.ts`, ognuna legata all'articolo che contiene la risposta. La scelta dipende dalla data e una domanda torna solo quando sono finite tutte. In Oggi è una riga chiusa con il testo della domanda: un tocco apre le opzioni sul posto, un altro le richiude. Dopo la risposta resta aperta; al riavvio dell'app torna chiusa e si può riaprire per rileggere. Vale la prima risposta. Non c'è un punteggio. Gli identificativi non si riusano.
  - **La sua scheda** (`/profile`): cinque testi e una scelta tra compagnia, spazio e «Dipende dal giorno», nel campo `profile` delle note. Si salva all'uscita da ogni campo, dalla pagina e dall'app. Durante la mestruazione e con il termometro verso 🧸 (fasce 0 e 1) `/day` mostra ciò che conforta, che cosa evitare e che cosa aiuta con il dolore.
  - **Resoconto** (`/report`): l'ultimo ciclo finito, o quello indicato, confrontato con i 6 precedenti. Le durate sotto i 15 giorni o sopra i 60 restano fuori dal confronto, perché indicano un inizio non segnato. In Oggi compare nei primi 3 giorni del ciclo nuovo. Un segnale risulta assente solo se nel ciclo è stato segnato qualcosa.
  - **Intervalli abituali** (`src/domain/ranges.ts`): ciclo tra 21 e 35 giorni, mestruazione fino a 7, come indica l'NHS. La nota sta in Lei, sugli ultimi 6 cicli, e nel resoconto. Con un contraccettivo ormonale non compare. Guida ed «Oggi, spiegato» usano gli stessi limiti.
  - **Che cosa ha funzionato** (`/works`): i consigli segnati come utili, o seguiti da un buon umore il giorno dopo, per fase. Un 👎 vince sull'umore. Con un contraccettivo ormonale i giorni fuori dalla mestruazione formano un gruppo solo.
  - **Consenso** (`/consent` e primo avvio): invita a parlarne con lei. Chi usa già l'app non la vede all'avvio e la trova nelle Impostazioni.
  - **Cancella tutti i dati** (Impostazioni): prima salva lo stato vuoto, poi toglie copie automatiche, file esportati nella cache e notifiche, e compatta il database. Restano lingua e blocco con impronta. Senza configurazione non parte nessuna notifica.
  - **Dati:** schema del database 5, backup versione 5. Database e file precedenti si aprono senza perdite.
- **Sblocco con impronta** (expo-local-authentication): opzione, spenta di default.
- **3 tab:** Oggi, Calendario, Impostazioni.
  - **Oggi:** termometro, consiglio con 👍/👎, fase, giorno del ciclo, conto alla rovescia al prossimo ciclo, pulsanti rapidi per segnare ciclo, rapporto e umore.
  - **Calendario:** il mese con ciclo segnato e previsto, ovulazione, rapporti ed emoji dell'umore. Si tocca un giorno per modificarlo.
  - **Impostazioni:** notifiche, orario, versione discreta, impronta, backup.
- **Widget Android** nell'MVP (react-native-android-widget): termometro e consiglio del giorno. Va verificata la compatibilità con l'SDK prima di partire.
- **Rapporto con un gesto:** tenendo premuto un giorno del calendario il rapporto si segna o si toglie, con vibrazione (expo-haptics). Si segna anche dal pulsante «Rapporto» in Oggi e dal foglio del giorno.
- **UI: direzione «notturno botanico»**, approvata il 2026-12-17.
  - **Riferimento visivo:** `design/notturno.html`. Le regole sono in `refs/NOTES.md`, da leggere prima di toccare la UI.
  - **Palette:**

    | Colore | Hex | Uso |
    |---|---|---|
    | Nero inchiostro | #0C0814 | sfondo |
    | Notte | #1A1129 | fogli dal basso |
    | Viola lunaria | #6B3FA0 | giorni del ciclo |
    | Ocra | #D8A93B | accento |
    | Osso | #EDEBF2 | testo |
    | Verde | #3F6B4E | solo in dettagli minimi |

    Niente rosa e niente viola fumo.
  - **Medaglione:** al centro di Oggi c'è un medaglione con l'incisione botanica della pianta della fase, in ocra su nero. Le incisioni sono tavole di pubblico dominio (Köhler 1887, Witte 1868) ricolorate. Sul widget l'effetto si ottiene ricolorando i PNG in fase di build; nell'app basta il PNG già ricolorato. Le fonti vanno in `CREDITS.md`.
  - **Termometro:** 5 semi ocra sull'arco inferiore del medaglione, da 🧸 a 🔥.
  - **Fasi = piante:**

    | Fase | Pianta |
    |---|---|
    | Mestruale | Papavero |
    | Follicolare | Lunaria |
    | Ovulazione | Belladonna |
    | Inizio luteale | Mandragora |
    | Premestruale | Aconito |

    Nella UI compare solo il nome della pianta, senza numeri romani né carte.
  - **Caratteri:** IM Fell English, sempre in tondo e mai in corsivo, per il nome della pianta, i consigli e i titoli. IM Fell English SC per il marchio. Libre Caslon Text per testi piccoli e numeri. Niente gotico.
  - **Icone:** SVG a tratto sottile in ocra (goccia, due semi, luna). Le emoji servono solo per l'umore e per gli estremi del termometro.
  - **Da evitare:** tralci o piante decorative ai bordi, carte dei tarocchi, cliché goth (teschi, candele, stelle), corsivo, gradienti, glass, card con ombra.
- **Notifiche: una frase sola, senza titolo.** Esempi del tono:
  - «Stasera nessuna fretta di dormire.»
  - «Ciclo previsto ieri.», con le azioni «È iniziato» e «Non ancora».
- **Aggiornamenti senza reinstallare: EAS Update (OTA) con expo-updates**, `runtimeVersion.policy: "fingerprint"`.
  - Le modifiche a JS, testi, consigli, immagini e stile arrivano da sole all'apertura dell'app, pubblicate con `eas update --branch production`.
  - Serve un APK nuovo solo se cambia il codice nativo: un modulo nativo nuovo, un permesso o un salto di SDK.
  - Per questo il primo build include già tutti i moduli nativi previsti: expo-notifications, expo-sqlite, expo-local-authentication, expo-haptics, react-native-android-widget, expo-updates, expo-document-picker e expo-sharing per il backup.
  - L'APK `preview` punta al canale `production`.
- **Copy:** ogni testo che l'utente legge (consigli, notifiche, UI) passa dalla skill `stop-slop` e rispetta le regole copy del `CLAUDE.md` globale. Alberto approva la raccolta dei consigli.
- **Licenza MIT**, repo pubblico su GitHub.
- **Firma APK:** si usa una sola chiave fin dal primo build. Cambiarla obbliga a disinstallare e fa perdere i dati.

## Fuori scope
- Modalità partner, sync, account, cloud.
- Chat AI.
- iOS.
- Intensità e orari dei sintomi, temperatura basale.
- Più profili.
- Pubblicazione su Play Store.

## File e interfacce
- `app/` (expo-router):
  - `(tabs)/index.tsx`: Oggi
  - `(tabs)/calendar.tsx`
  - `(tabs)/settings.tsx`
  - `onboarding.tsx`
- `src/domain/`: logica pura, senza import di React Native, testata con Jest.
  - `cycle.ts`: previsione
  - `phase.ts`: fase e giorno del ciclo
  - `thermometer.ts`: base per fase più correzione dagli umori
  - `tips.ts`: selezione pesata dai voti
  - `notifications.ts`: piano delle notifiche, cioè quali notifiche e quando, dato lo stato
- `src/db/`: schema expo-sqlite, migrazioni, export/import JSON.
- `src/content/tips.ts`: raccolta dei consigli.
- `src/widget/`: widget Android.
- `.maestro/`: flussi end-to-end.

## Pass bar
- [ ] `npx tsc --noEmit` esce 0
- [ ] `npx jest` esce 0, con test su `src/domain/` per:
  - previsione: nessuno storico, 1 ciclo, 6 cicli, cicli irregolari, ritardo;
  - fase per ogni giorno del ciclo;
  - termometro, sia con la sola base sia corretto dagli umori;
  - selezione dei consigli pesata dai voti;
  - piano delle notifiche: cambio di fascia, ciclo in arrivo, ritardo, al massimo 3 a settimana senza la giornaliera, testo senza giorno né fase.
- [ ] `npx expo-doctor` esce 0
- [ ] Export e reimport JSON: test che dopo il round-trip lo stato sia identico.
- [ ] `src/content/tips.ts` ha almeno 80 consigli, almeno 15 per fascia. È passato da stop-slop e Alberto l'ha approvato.
- [ ] `eas build -p android --profile preview` produce l'APK (si lancia solo dopo il «vai» di Alberto).
- [ ] Flusso Maestro `.maestro/onboarding.yaml` verde sull'emulatore: «Non ricordo» → «Il ciclo è iniziato oggi» → la Home mostra il termometro su 🧸 → segno l'umore → il giorno compare in Calendario con l'emoji.
- [ ] Contrasto: testo su sfondo almeno 4.5:1 (WCAG AA), verificato con `check_contrast` di dembrandt.
- [ ] Test che il calendario, tenendo premuto un giorno, segni il rapporto e tenendolo premuto di nuovo lo tolga (Jest o Maestro).
- [ ] Screenshot di Oggi, Calendario con il foglio del giorno, foglio Umore, notifica e widget, confrontati con `design/notturno.html`: stessa palette, medaglione inciso in ocra, nessun corsivo, nessun tralcio decorativo.
- [ ] OTA: dopo aver installato l'APK, una modifica di solo testo pubblicata con `eas update --branch production` compare sul telefono alla seconda apertura, senza reinstallare.
- [ ] Verifica sul telefono di Alberto: APK installato; dal pulsante di debug «Invia notifica di prova» la notifica arriva e l'azione «È arrivato» registra il ciclo; il widget è sulla Home e si aggiorna.
