# Direzione artistica: notturno botanico (v4)

Aggiornamento del 2026-12-17: Alberto ha scelto il «quadrante» tra i tre mock di `design/v4/oggi-v4.html`.

- **Oggi:** un anello con un seme per giorno del ciclo (viola = mestruazione, cerchio ocra = ovulazione, seme grande col numero = oggi) e la pianta intera in mezzo. Tutto centrato. Il termometro è una riga in alto a destra.
- **Azioni:** Ciclo, Rapporto e Umore hanno lo stesso peso, in una barra divisa da filetti. L'app si apre di rado: niente inviti a segnare l'umore ogni giorno.
- **Lei:** scheda con la foglia, raccoglie note, date, ricorrenze e statistiche.
- **Impostazioni e liste:** righe con filetto, niente pulsanti a pillola per le azioni rare.
- **Caratteri:** IM Fell English per nomi, titoli e consigli; IM Fell English SC per i titoli di sezione; Libre Caslon Text per testi piccoli e numeri, perché in IM Fell l'1 sembra una I. Figtree non si usa più.

---

## Versione 3 (medaglione)

Aggiornamento del 2026-12-17: mock in `design/notturno.html`, reference app in `refs/moodboard-2.html` (Co–Star, Purple Garden di Mother Design).

Cambiamenti della v3 rispetto ai tarocchi:
- Non ci sono più carte né mazzo: al centro c'è un medaglione tondo, il seme della lunaria, con l'incisione della pianta in ocra su notte.
- I 5 semi del termometro sono sull'arco del medaglione.
- Le piante stilizzate restano accenni: un tralcio sottile lungo il bordo.
- Il verde è solo un dettaglio, sulle foglie del tralcio.
- Le notifiche sono una frase sola, senza titolo.
- Il calendario ha celle alte, con l'emoji sotto il numero e il dettaglio del giorno in un foglio dal basso.

---

## Storico: tarocchi con piante

Scelta da Alberto il 2026-12-17, dopo i tre mondi (`design/mondi.html`, scartati) e la moodboard (`refs/moodboard.html`).

## Idea
Ogni fase del ciclo è una carta dei tarocchi con l'incisione di una pianta. Ogni giorno apri l'app e trovi la carta del giorno; la tocchi, si gira e sul retro c'è il consiglio.

Mazzo provvisorio, da far approvare ad Alberto:

| Carta | Fase | Termometro |
|---|---|---|
| I Il Papavero | mestruale | coccole |
| II La Lunaria | follicolare | |
| III La Belladonna | ovulazione | piccante |
| IV La Mandragora | inizio luteale | |
| V L'Aconito | premestruale | coccole, da maneggiare con cura |

## Palette
| Nome | Hex | Uso |
|---|---|---|
| Nero inchiostro | #0A0710 | sfondo |
| Notte | #1F1433 | |
| Viola lunaria | #6B3FA0 | giorni del ciclo |
| Verde | #3F6B4E | solo dettagli (foglie) |
| Ocra | #D8A93B | accento, semi del termometro |
| Osso | #EDEBF2 | fronte delle carte, testo |

Il viola fumo (#B9A3E3) è scartato: ad Alberto non piaceva.

## Caratteri
- **UnifrakturMaguntia (gotico):** SOLO per il nome sulla carta.
- **IM Fell English:** numeri romani, consigli e titoli. Sempre in tondo, MAI in corsivo.
- **Figtree:** interfaccia.

## Immagini
Tavole botaniche di pubblico dominio (Köhler 1887, Witte 1868, NYPL) su Wikimedia Commons, passate in duotone inchiostro/osso. Nell'app vanno scaricate e incluse negli asset, con la fonte citata in `CREDITS.md`.

## Da evitare (feedback di Alberto)
- Lo stereotipo goth: teschi, pizzo, candele, stelle, cristalli.
- Il cliché da app femminile: rosa, cuoricini, tono dolce.
- Il corsivo.
- Il gotico fuori dal nome della carta.
- Il copy esplicito sul termometro (mai «luna piena vuol dire piccante»): resta allusivo.
- I default AI: gradiente viola, glass, Inter, card con ombra, Lucide.
