# Lunaria

[English](README.md) · [Español](README.es.md) · **Italiano**

Lunaria è un'app Android per una persona sola: il partner di chi ha il ciclo mestruale. Registri il ciclo di lei, i giorni in cui avete avuto rapporti e l'umore che noti. Ogni giorno l'app la colloca su una scala da 🧸 (coccole) a 🔥 (qualcosa di più piccante) e ti dà un consiglio concreto.

L'app funziona offline, senza account, server, analytics o AI. La tua partner non installa niente.

È disponibile in italiano, inglese e spagnolo. Sceglie la lingua dal fuso orario del telefono e puoi cambiarla nelle Impostazioni.

## Installazione

Lunaria funziona solo sui telefoni Android. Non è sul Play Store, quindi si installa da un file. Esegui questi passaggi dal telefono.

1. **Scarica l'app:** [lunaria-1.3.0.apk](https://github.com/albedimaria/lunaria/releases/download/v1.3.0/lunaria-1.3.0.apk) (114 MB). È il file allegato alla [release 1.3.0](https://github.com/albedimaria/lunaria/releases/tag/v1.3.0), l'ultima che contiene l'app. Le release successive arrivano sul telefono come aggiornamenti.
2. **Apri il file** dalla notifica di download del browser o dall'app File.
3. **Consenti l'installazione dal browser.** La prima volta Android avvisa che il telefono non è autorizzato a installare app sconosciute da questa origine. Tocca **Impostazioni**, attiva **Consenti da questa origine**, torna indietro e tocca **Installa**. I nomi possono cambiare un po' secondo la marca del telefono.
4. **Se Google Play Protect propone di analizzare l'app,** accetta e attendi il risultato. Play Protect lo chiede per le app che non ha ancora visto. Lascialo attivo e, se segnala l'app come dannosa, non installarla: [apri una segnalazione](https://github.com/albedimaria/lunaria/issues) con il testo del messaggio.
5. **Apri Lunaria con il telefono connesso a internet.** Lasciala aperta un minuto, così scarica l'aggiornamento, poi chiudila dalle app recenti e riaprila.
6. **Leggi la pagina sul consenso, poi rispondi all'unica domanda:** il giorno in cui è iniziato l'ultimo ciclo. Se non lo ricordi, tocca «Non ricordo» e segna il prossimo quando arriva.

Dopo l'installazione puoi togliere il permesso al browser: Impostazioni → App → Accesso speciale per le app → Installa app sconosciute.

**Gli aggiornamenti** arrivano da soli. L'app li scarica quando la apri e li applica all'apertura successiva. Se hai già una versione precedente, installa il file sopra quella: i dati restano.

<p>
  <img src="docs/screenshots/today.png" width="200" alt="Oggi: l'incisione della lunaria nel quadrante dei giorni del ciclo, il consiglio e i prossimi tre giorni">
  <img src="docs/screenshots/phase.png" width="200" alt="Il foglio che spiega la fase in corso">
  <img src="docs/screenshots/quiz.png" width="200" alt="La domanda di oggi: un quiz a scelta multipla in Oggi">
  <img src="docs/screenshots/history.png" width="200" alt="Storico: un anno di cicli e ovulazioni">
</p>
<p>
  <img src="docs/screenshots/calendar.png" width="200" alt="Calendario con i giorni segnati, previsti e di ovulazione, e il riepilogo del mese">
  <img src="docs/screenshots/insights.png" width="200" alt="Cosa ho notato: regolarità del ciclo e umori ricorrenti">
  <img src="docs/screenshots/stats.png" width="200" alt="Statistiche: la durata di ogni ciclo e della mestruazione">
  <img src="docs/screenshots/report.png" width="200" alt="Resoconto del ciclo: durata, mestruazione, previsione, umori e segnali">
</p>
<p>
  <img src="docs/screenshots/library.png" width="200" alt="Biblioteca: la ricerca e gli articoli sulle basi">
  <img src="docs/screenshots/article.png" width="200" alt="Un articolo della biblioteca">
  <img src="docs/screenshots/hormones.png" width="200" alt="Le curve degli ormoni nel ciclo, con il giorno attuale segnato">
</p>

<img src="docs/screenshots/widgets.jpg" width="600" alt="Il widget per la schermata Home in due formati, con quadrante, consiglio e termometro">

*Screenshot dall'emulatore, con dati dimostrativi.*

## Funzioni

- **Oggi:** un quadrante con un seme per ogni giorno del ciclo intorno alla pianta della fase, il termometro nella riga in alto e il consiglio del giorno, che puoi votare, con il motivo legato alla fase. Seguono i prossimi tre giorni. Tocca il nome della pianta per la spiegazione della fase. Dalla barra in basso segni ciclo, rapporto e umore.
- **Calendario:** cicli segnati, ovulazione, rapporti, segnali e un'emoji dell'umore per ogni giorno, con il riepilogo del mese sotto la griglia. I giorni previsti sfumano secondo la probabilità. Tieni premuto un giorno per segnare o togliere un rapporto. Tocca un giorno futuro, fino a 180 giorni, per vedere fase, termometro, probabilità del ciclo e affidabilità della previsione. Il riepilogo del mese suggerisce i giorni migliori per un'uscita.
- **Lei:** le tue note su di lei (cibo, fiori, cosa la tira su, scorte, date importanti), ciò che l'app ha notato, le statistiche e lo storico. Alcuni consigli usano le note, quando ci sono.
- **La sua scheda:** cinque domande a cui rispondere insieme e una scelta tra compagnia e spazio. Nei giorni difficili le sue risposte compaiono in «Oggi, spiegato».
- **Biblioteca:** 33 articoli su mestruazione, dolore e patologie, disturbi premestruali, fertilità e contraccezione, sesso, prodotti, sonno, cibo e movimento, con ricerca e segnalibri. Comprende un glossario e 16 convinzioni diffuse confrontate con gli studi. Ogni articolo riporta le fonti e la data di revisione. Nessun medico ha revisionato i testi. Si apre da Lei.
- **La domanda di oggi:** una domanda a scelta multipla in Oggi, da una raccolta di 66. La risposta arriva con una spiegazione e l'articolo da leggere.
- **Oggi, spiegato:** una scheda che cambia con il giorno del ciclo, con 18 testi in tutto. Dice che cosa accade nel corpo, come potrebbe sentirsi, che cosa aiuta e che cosa arriva dopo, e si adatta alla durata dei suoi cicli. Si apre da Oggi.
- **Fasi del ciclo:** una guida da leggere nell'app. Ogni fase ha la sua scheda: che cos'è, ormoni, corpo, umore, desiderio dove cambia e quando sentire un medico. Si apre da Lei, dalla fase in Oggi e da ogni giorno del calendario. I fatti vengono dal Manuale MSD, dall'NHS, dall'Office on Women's Health degli Stati Uniti e da studi elencati nella guida.
- **Curva degli ormoni:** l'andamento tipico di FSH, estrogeni, LH e progesterone nella durata dei suoi cicli, con il giorno attuale segnato. L'app non misura i suoi ormoni. Le curve sono nella guida e nella scheda di ogni fase.
- **Consigli tuoi:** li scrivi e scegli la fascia del termometro. Entrano nella raccolta dal giorno dopo. Se segni un consiglio come fatto, l'app mostra l'umore del giorno seguente. Con dati sufficienti confronta quei giorni con gli altri, come semplice conteggio.
- **Idee regalo:** annoti ciò che lei nomina. Le idee ricompaiono in Oggi tre settimane prima di una data importante.
- **Segnali:** dolori, mal di testa, stanchezza, sonno agitato, gonfiore, nausea, mal di schiena, seno dolente, acne e voglie di cibo, nel foglio dell'umore e in quello del giorno. Ognuno ha una scheda con cause, durata abituale, che cosa aiuta e quando sentire un medico.
- **Cosa ho notato:** regolarità del ciclo, durata della mestruazione, umore ricorrente in ogni fase e cicli più lunghi o più corti del solito. Con pochi dati la sezione resta vuota.
- **Statistiche:** un grafico con la durata di ogni ciclo, i giorni di mestruazione e la media.
- **Resoconto del ciclo:** durata, umori, segnali e previsione di un ciclo finito, confrontati con i precedenti. Compare in Oggi nei primi tre giorni del ciclo nuovo e si apre da Lei o dallo storico.
- **Intervalli abituali:** una nota quando i cicli escono dai 21-35 giorni o la mestruazione supera i 7, con le possibili cause e senza diagnosi. Con un contraccettivo ormonale non compare.
- **Che cosa ha funzionato:** i consigli andati bene, divisi per fase.
- **Storico:** tutti i cicli in elenco, con lo scarto in giorni dalla previsione, oppure un anno intero a colpo d'occhio.
- **Previsione:** una media pesata degli ultimi 8 cicli, con un margine stimato dai tuoi dati. Senza storico assume 28 giorni, 5 dei quali di mestruazione. Colloca l'ovulazione 14 giorni prima del ciclo successivo e mostra la finestra fertile a titolo informativo.
- **Contraccettivo ormonale:** un'opzione nelle Impostazioni che toglie ovulazione e fasi. Il termometro segue allora gli umori segnati.
- **Termometro:** ogni fase ha un valore di partenza. Dopo 3 cicli completi l'app segue gli umori segnati, per posizione nel ciclo e giorno della settimana.
- **Consigli:** una raccolta fissa, divisa per fascia del termometro e fase, con alcuni consigli per il sabato e la domenica. Quelli votati come utili tornano più spesso, gli altri meno.
- **Notifiche:** locali, al massimo 3 a settimana, pianificate per 45 giorni e consegnate all'ora che scegli. Riguardano il cambio di fascia, il ciclo in arrivo tra 2 giorni con le scorte delle tue note, il ritardo con il pulsante «È iniziato», una data importante tra 3 giorni e le idee regalo 14 giorni prima di una data. Il testo non cita mai il giorno del ciclo o la fase. Nelle Impostazioni trovi la versione discreta e la notifica giornaliera, entrambe spente all'inizio.
- **Sblocco con impronta:** facoltativo, spento all'inizio.
- **Widget:** una versione ridotta del quadrante con consiglio e termometro, in formato quadrato o su una riga 4×1.
- **Primo avvio:** una pagina che invita a parlarne con lei, poi una sola domanda sull'inizio dell'ultimo ciclo.
- **Lingue:** italiano, inglese e spagnolo. La scelta automatica segue il fuso orario (Italia e Paesi di lingua spagnola), poi la lingua del telefono, poi l'inglese. Non usa la posizione e non chiede permessi.

Fuori dal progetto: modalità per la partner, sincronizzazione, intensità dei sintomi, temperatura basale, iOS e Play Store.

## Aspetto

La direzione è un notturno botanico in nero inchiostro, ocra e viola lunaria. Al centro di Oggi c'è l'incisione della pianta della fase: papavero, lunaria, belladonna, mandragora e aconito. Titoli e consigli usano IM Fell English, i testi piccoli e i numeri Libre Caslon Text.

Le incisioni sono tavole di pubblico dominio da Wikimedia Commons, ricolorate in ocra. [CREDITS.md](CREDITS.md) elenca ogni tavola e ogni font con fonte e licenza.

## Per chi sviluppa

Expo SDK 58, TypeScript, expo-router, expo-sqlite, expo-notifications e react-native-android-widget. La logica di dominio sta in `src/domain/`, in TypeScript puro con test Jest. I testi delle tre lingue stanno in `src/content/`.

Servono Node 22, un account Expo e `eas-cli`.

```sh
npm install
npx tsc --noEmit
npx jest
eas build -p android --profile preview
```

Le sezioni [Build](README.md#build) e [Updates](README.md#updates) del README inglese spiegano build, aggiornamenti e chiave di firma.

## Privacy

I dati restano sul telefono, in un database SQLite locale. L'unica richiesta di rete è il controllo degli aggiornamenti di expo-updates. Ogni settimana l'app salva una copia sul telefono e conserva le ultime 4; dalle Impostazioni ripristini la più recente. Per passare a un telefono nuovo, esporta un file JSON dalle Impostazioni e importalo lì. **Cancella tutti i dati**, nelle Impostazioni, svuota l'app e le copie settimanali.

## Licenza

MIT. Vedi [LICENSE](LICENSE).
