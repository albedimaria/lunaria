import type { Hormone, HormoneTrend } from '../domain/hormones';
import type { Moment } from '../domain/moment';
import type { Signal } from '../domain/types';

/** Il testo di un momento del ciclo, nei quattro capitoli di «Oggi, spiegato». */
export interface MomentText {
  title: string;
  lead: string;
  body: readonly string[];
  feel: readonly string[];
  help: readonly string[];
  after: readonly string[];
}

/** La scheda di un segnale. */
export interface SignalText {
  lead: string;
  causes: readonly string[];
  duration: readonly string[];
  help: readonly string[];
  doctor: readonly string[];
}

export interface Explain {
  day: {
    title: string;
    sections: { body: string; feel: string; help: string; after: string };
    /** L'ovulazione è un intervallo di giorni da oggi. */
    ovulation: (from: number, to: number) => string;
    period: (inDays: number, approximate: boolean) => string;
    phase: (name: string) => string;
    signals: string;
    moments: Record<Moment, MomentText>;
  };
  hormones: {
    title: string;
    /** Sopra il grafico: tipico, non misurato su di lei. */
    typical: (length: number) => string;
    scale: string;
    names: Record<Hormone, string>;
    trend: Record<HormoneTrend, string>;
    today: (day: number) => string;
    late: string;
    hormonal: string;
    /** Solo per lo screen reader. */
    chart: (length: number) => string;
  };
  signals: {
    title: string;
    intro: string;
    sections: { causes: string; duration: string; help: string; doctor: string };
    others: string;
    hormonal: string;
    texts: Record<Signal, SignalText>;
  };
  revised: (date: string) => string;
}

/** Ultima revisione dei testi su giorno, ormoni e segnali. */
export const REVISED = '2026-12-29';

/** Fonti di giorno e curva: le stesse in ogni lingua. */
export const DAY_SOURCES = [
  'MSD Manual, Menstrual Cycle; Female Reproductive Endocrinology; Menstrual Cramps; Premenstrual Syndrome',
  'Reed & Carr, The Normal Menstrual Cycle and the Control of Ovulation, Endotext',
  'Häggström, WikiJournal of Medicine, 2014',
  'Office on Women’s Health (USA), Your menstrual cycle and your health; Premenstrual syndrome',
  'NHS (UK), Period pain; Ovulation pain; PMS; Missed or late periods; Doing a pregnancy test; Combined pill',
  'MSD Manual, Hormonal Methods of Contraception',
] as const;

export const SIGNAL_SOURCES: Record<Signal, readonly string[]> = {
  dolori: ['MSD Manual, Menstrual Cramps', 'NHS (UK), Period pain; Ovulation pain'],
  testa: ['Office on Women’s Health (USA), Migraine', 'NHS (UK), Headaches; Combined pill: who can take it'],
  stanchezza: [
    'NHS (UK), Tiredness and fatigue',
    'MSD Manual, Premenstrual Syndrome',
    'Office on Women’s Health (USA), Your menstrual cycle and your health; Premenstrual syndrome',
  ],
  sonno: ['NHS (UK), Insomnia', 'Sleep Foundation, PMS and Insomnia', 'Office on Women’s Health (USA), Premenstrual syndrome'],
  gonfiore: [
    'White et al., Obstetrics and Gynecology International, 2011',
    'NHS (UK), Bloating; Ovarian cancer symptoms',
    'MedlinePlus, Premenstrual Syndrome',
  ],
  nausea: ['MSD Manual, Menstrual Cramps', 'NHS (UK), Feeling sick (nausea); Missed or late periods'],
  schiena: ['NHS (UK), Back pain; Period pain', 'MSD Manual, Menstrual Cramps'],
  seno: ['NHS (UK), Breast pain'],
  acne: ['Geller et al., Premenstrual flare of acne, Archives of Dermatology, 2001', 'NHS (UK), Acne; PMS'],
  voglie: [
    'The Effect of the Menstrual Cycle on Energy Intake, Nutrition Reviews, 2025',
    'Office on Women’s Health (USA), Premenstrual syndrome',
    'MedlinePlus, Premenstrual Syndrome',
  ],
};

/** I fatti medici vengono da DAY_SOURCES e SIGNAL_SOURCES: chi cambia un testo controlla la fonte. */
export const explainIt: Explain = {
  day: {
    title: 'Oggi, spiegato',
    sections: { body: 'Nel corpo', feel: 'Come potrebbe sentirsi', help: 'Che cosa aiuta', after: 'Che cosa arriva dopo' },
    ovulation: (from, to) => `L’ovulazione è stimata tra ${from} e ${to} giorni.`,
    period: (n, approximate) =>
      n === 0
        ? 'Il prossimo ciclo è previsto oggi.'
        : n === 1
          ? 'Il prossimo ciclo è previsto domani.'
          : `Il prossimo ciclo è previsto tra ${approximate ? 'circa ' : ''}${n} giorni.`,
    phase: (name) => `${name}: la scheda completa`,
    signals: 'I segnali di oggi',
    moments: {
      primoGiorno: {
        title: 'Primo giorno di flusso',
        lead: 'Comincia un ciclo nuovo.',
        body: [
          'Estrogeni e progesterone sono bassi. Senza il loro sostegno il rivestimento dell’utero si sfalda ed esce insieme al sangue.',
          'L’utero si contrae per espellerlo, sotto l’effetto di sostanze chiamate prostaglandine. Da queste contrazioni nascono i crampi.',
        ],
        feel: [
          'Il dolore di solito è più forte circa 24 ore dopo l’inizio del flusso. Possono aggiungersi stanchezza e mal di testa.',
          'La tensione dei giorni scorsi può cominciare a sciogliersi.',
        ],
        help: [
          'Una borsa dell’acqua calda avvolta in un panno e una serata senza impegni.',
          'Un antidolorifico da banco come l’ibuprofene, se lei può prenderlo.',
        ],
        after: ['Il secondo giorno il flusso è spesso più abbondante. Il dolore si attenua di solito in due o tre giorni.'],
      },
      secondoGiorno: {
        title: 'Il flusso più abbondante',
        lead: 'In media il secondo giorno è il più intenso.',
        body: [
          'L’utero continua a contrarsi e a eliminare il rivestimento. In tutta la mestruazione la perdita media è di circa due cucchiai di sangue.',
          'L’FSH è un po’ più alto. Con questo segnale l’ipofisi avvia nell’ovaio la crescita di nuovi follicoli.',
        ],
        feel: [
          'I crampi possono arrivare alla schiena e alle cosce. Se la notte è stata interrotta dal dolore, oggi l’energia può essere poca.',
        ],
        help: [
          'Calore, una camminata breve o qualche posizione di yoga, secondo quello che preferisce.',
          'Occupati tu della spesa e della cena. Controlla che in casa ci siano assorbenti e antidolorifici.',
        ],
        after: ['Nei prossimi giorni flusso e crampi di solito diminuiscono.'],
      },
      flussoCala: {
        title: 'Il flusso diminuisce',
        lead: 'La parte più faticosa di solito è passata.',
        body: [
          'Il rivestimento dell’utero è in gran parte eliminato e le contrazioni si riducono.',
          'Nell’ovaio crescono diversi follicoli, le piccole sacche che contengono gli ovuli. Gli estrogeni sono ancora bassi.',
        ],
        feel: [
          'I crampi in genere si fermano entro il terzo giorno. L’umore può essere più disteso rispetto ai giorni prima del flusso.',
          'La stanchezza può durare un po’ di più, soprattutto se il flusso è stato abbondante.',
        ],
        help: ['Un’attività leggera da fare insieme, come una passeggiata.', 'Pasti regolari e qualche ora di sonno in più.'],
        after: ['Con la fine del flusso gli estrogeni cominciano a salire. Molte donne sentono tornare l’energia.'],
      },
      ripresa: {
        title: 'La ripresa',
        lead: 'Il flusso è finito e l’utero si ricostruisce.',
        body: [
          'I follicoli producono estrogeni in quantità crescente. Il rivestimento dell’utero, molto sottile dopo la mestruazione, torna a ispessirsi.',
          'Il progesterone resta basso.',
        ],
        feel: ['Crampi e gonfiore di solito sono passati. Molte donne riferiscono più energia e un umore stabile, con differenze ampie da persona a persona.'],
        help: ['Proponi l’uscita o l’attività rimandata la settimana scorsa.', 'È un buon momento per programmare insieme le prossime settimane.'],
        after: ['Un follicolo prende il sopravvento sugli altri e si prepara a liberare l’ovulo.'],
      },
      crescita: {
        title: 'Gli estrogeni in aumento',
        lead: 'Un follicolo sta maturando più degli altri.',
        body: [
          'Il follicolo dominante produce la maggior parte degli estrogeni. L’FSH scende e gli altri follicoli si riassorbono.',
          'Il muco del collo dell’utero aumenta e diventa a poco a poco più trasparente ed elastico.',
        ],
        feel: ['Energia e buonumore possono essere in crescita. Per molte donne può aumentare anche il desiderio.'],
        help: ['Una serata fuori, un invito a cena, un po’ di corteggiamento.', 'Se avete un discorso importante in sospeso, questi giorni possono essere adatti.'],
        after: ['Quando gli estrogeni restano alti per circa due giorni, l’ipofisi risponde con il picco di LH che porta all’ovulazione.'],
      },
      vigilia: {
        title: 'Verso l’ovulazione',
        lead: 'Gli estrogeni sono vicini al massimo del ciclo.',
        body: [
          'Gli estrogeni raggiungono il massimo circa un giorno e mezzo prima dell’ovulazione. Subito dopo sale l’LH, l’ormone che fa uscire l’ovulo.',
          'Il muco cervicale è abbondante e simile all’albume. Questi giorni rientrano tra quelli fertili.',
        ],
        feel: ['Molte donne si sentono più energiche e sicure di sé. In diversi studi il desiderio è più alto in questo periodo.'],
        help: ['Dedicale una serata, con il telefono lontano.', 'Falle un complimento preciso e lascia che sia lei a dare il ritmo.'],
        after: ['Il giorno esatto dell’ovulazione può spostarsi anche in chi ha cicli regolari.'],
      },
      ovulazione: {
        title: 'Intorno all’ovulazione',
        lead: 'Intorno a questi giorni l’ovaio libera l’ovulo.',
        body: [
          'L’ovulo esce circa 10-12 ore dopo il picco di LH e resta fecondabile per 12-24 ore. La data di oggi è una stima.',
          'Gli estrogeni scendono in fretta e il progesterone comincia a salire.',
        ],
        feel: [
          'Può sentirsi in forma e avere più desiderio.',
          'Alcune donne avvertono un dolore sordo o una fitta su un lato del basso ventre. Dura da pochi minuti a uno o due giorni.',
        ],
        help: ['Tempo per voi due, senza un programma fitto.', 'Se sente la fitta, calore sul ventre e un antidolorifico da banco che lei può prendere.'],
        after: ['Il follicolo vuoto si trasforma nel corpo luteo, che produrrà progesterone per circa due settimane.'],
      },
      dopoOvulazione: {
        title: 'Dopo l’ovulazione',
        lead: 'Comincia la seconda metà del ciclo.',
        body: [
          'Il corpo luteo, nato dal follicolo che ha liberato l’ovulo, produce progesterone. La temperatura a riposo sale di circa mezzo grado.',
          'Il muco cervicale diventa più denso. L’ovulazione può essere avvenuta in ritardo, quindi i giorni fertili possono continuare.',
        ],
        feel: ['L’energia spesso è ancora buona. Il desiderio tende a scendere mentre il progesterone aumenta.'],
        help: ['Un programma tranquillo, come una cena in casa o un film scelto insieme.', 'Attenzioni e vicinanza, senza aspettative.'],
        after: ['Il progesterone continua a salire e gli estrogeni aumentano una seconda volta, meno della prima.'],
      },
      luteale: {
        title: 'Il progesterone in aumento',
        lead: 'L’utero si prepara a una possibile gravidanza.',
        body: [
          'Il progesterone rende il rivestimento dell’utero spesso e ricco di nutrienti. Anche gli estrogeni risalgono.',
          'I due ormoni agiscono sul seno, che può diventare gonfio e sensibile.',
        ],
        feel: ['Sono spesso giorni tranquilli. Alcune donne si sentono un po’ più lente o hanno più appetito.'],
        help: ['Cucina qualcosa di sostanzioso e proponi una serata in casa.', 'Il movimento regolare può ridurre i disturbi dei giorni prima del ciclo.'],
        after: ['Il progesterone arriva al massimo da 6 a 8 giorni dopo l’ovulazione.'],
      },
      piccoLuteale: {
        title: 'Il progesterone verso il massimo',
        lead: 'La seconda metà del ciclo è nel pieno.',
        body: [
          'Il corpo luteo lavora a pieno ritmo e il rivestimento dell’utero è pronto ad accogliere un ovulo fecondato.',
          'Senza una gravidanza, tra pochi giorni il corpo luteo comincerà a spegnersi.',
        ],
        feel: ['Può avere più bisogno di calma. In alcune donne i disturbi premestruali iniziano già adesso, con tensione al seno, gonfiore o stanchezza.'],
        help: ['Circa otto ore di sonno, meno caffè e meno sale.', 'Alleggerisci la settimana e prenditi un impegno che pesa su di lei.'],
        after: ['Estrogeni e progesterone cominciano a scendere. I giorni prima del ciclo possono portare qualche disturbo.'],
      },
      premestruale: {
        title: 'Gli ormoni in calo',
        lead: 'Il corpo luteo si sta spegnendo.',
        body: [
          'Senza una gravidanza estrogeni e progesterone scendono insieme. Il corpo può reagire a questo calo con gonfiore, seno dolente o mal di testa.',
        ],
        feel: [
          'Possono comparire irritabilità, tristezza o sonno leggero. Molte donne non notano cambiamenti d’umore.',
          'Se è arrabbiata, chiedile il motivo e lascia il ciclo fuori dalla discussione.',
        ],
        help: ['Pasti piccoli e frequenti, meno sale, meno alcol.', 'Ascoltala senza proporre subito una soluzione.'],
        after: ['Gli ormoni continuano a calare fino al flusso. I crampi possono iniziare un po’ prima.'],
      },
      ultimiGiorni: {
        title: 'Gli ultimi giorni prima del ciclo',
        lead: 'Estrogeni e progesterone sono quasi al minimo.',
        body: [
          'Il rivestimento dell’utero perde il suo sostegno e si prepara a sfaldarsi. L’FSH ricomincia a salire in vista del ciclo successivo.',
        ],
        feel: [
          'Se soffre di disturbi premestruali, questi possono essere i giorni più pesanti. Stanchezza, gonfiore e sonno disturbato sono frequenti.',
        ],
        help: [
          'Controlla le scorte: assorbenti, antidolorifici, qualcosa che le piace.',
          'Se di solito ha crampi forti, il medico può consigliarle di prendere l’antidolorifico già uno o due giorni prima del flusso.',
        ],
        after: ['I disturbi premestruali di solito passano entro pochi giorni dall’inizio del flusso.'],
      },
      attesa: {
        title: 'Il ciclo è vicino',
        lead: 'Il flusso potrebbe iniziare da un momento all’altro.',
        body: [
          'Il calo di estrogeni e progesterone è quasi completo e il rivestimento dell’utero sta per sfaldarsi. L’inizio può spostarsi di qualche giorno.',
        ],
        feel: ['Può sentire i primi crampi o un peso al basso ventre. Il gonfiore è spesso al massimo il primo giorno di flusso.'],
        help: ['Tieni pronta la borsa dell’acqua calda.', 'Se avete un impegno fuori, metti in borsa quello che può servirle.'],
        after: ['Il primo giorno di flusso comincia un ciclo nuovo. Segnalo in Lunaria per aggiornare la previsione.'],
      },
      ritardo: {
        title: 'Qualche giorno di ritardo',
        lead: 'Il ciclo può variare da un mese all’altro.',
        body: [
          'Un ritardo dipende spesso da un’ovulazione arrivata più tardi del previsto. La seconda metà del ciclo varia meno della prima.',
          'Anche lo stress può spostare le date.',
        ],
        feel: ['I disturbi premestruali possono durare più a lungo. L’attesa stessa può mettere in ansia, soprattutto se una gravidanza è possibile.'],
        help: [
          'Chiedile come sta e lascia a lei la scelta di parlarne.',
          'Se una gravidanza è possibile, la maggior parte dei test si può fare dal primo giorno di ritardo.',
        ],
        after: ['Il flusso può arrivare nei prossimi giorni. Quando inizia, segnalo in Lunaria.'],
      },
      ritardoLungo: {
        title: 'Più di una settimana di ritardo',
        lead: 'La stima di Lunaria per questo ciclo non è più attendibile.',
        body: [
          'L’ovulazione può essere arrivata molto tardi o essere mancata. Tra le altre cause ci sono una gravidanza, lo stress e una variazione di peso importante.',
          'Se il ciclo è iniziato e non l’hai segnato, puoi aggiungerlo dal calendario.',
        ],
        feel: ['Può essere preoccupata oppure tranquilla, se per lei i ritardi sono abituali.'],
        help: [
          'Se una gravidanza è possibile, è il momento di fare un test. Accompagnala nella scelta, qualunque sia il risultato.',
          'Un medico può aiutare se i cicli diventano irregolari o superano spesso i 38 giorni.',
        ],
        after: ['Dopo tre mesi senza mestruazione serve una visita.'],
      },
      ormonale: {
        title: 'Con un contraccettivo ormonale',
        lead: 'Gli ormoni restano più stabili nel corso del mese.',
        body: [
          'Pillola, anello e cerotto di solito bloccano l’ovulazione. Le fasi del ciclo naturale non valgono, quindi Lunaria non stima che cosa accade giorno per giorno.',
        ],
        feel: ['Umore ed energia dipendono soprattutto dalle giornate: sonno, lavoro, stress. Gli umori che segni in Lunaria aiutano a riconoscere eventuali ricorrenze.'],
        help: [
          'Chiedile come sta senza presupporre che dipenda dagli ormoni.',
          'Se dall’inizio del contraccettivo nota cambiamenti d’umore o mal di testa, può parlarne con il medico.',
        ],
        after: ['Con molti metodi il flusso arriva nella settimana di pausa. Con altri può essere irregolare o assente.'],
      },
      ormonaleFlusso: {
        title: 'I giorni del flusso',
        lead: 'Con un contraccettivo ormonale il flusso segue la pausa.',
        body: [
          'Con pillola, anello e cerotto il flusso arriva nei giorni senza ormoni. Con altri metodi può comparire in modo irregolare.',
        ],
        feel: ['Può avere crampi, anche se in alcune donne la pillola riduce i dolori mestruali. Il mal di testa è tra gli effetti indesiderati più comuni.'],
        help: ['Calore sul ventre, riposo e un antidolorifico da banco che lei può prendere.', 'Occupati tu delle faccende di oggi.'],
        after: ['Dopo la pausa riprende il contraccettivo. Le pillole saltate all’inizio della confezione aumentano molto la probabilità di una gravidanza.'],
      },
      ormonaleRitardo: {
        title: 'Il flusso non è arrivato',
        lead: 'Con un contraccettivo ormonale il flusso può mancare.',
        body: ['L’assenza del flusso è comune nei primi mesi di pillola. Con impianto e iniezione può durare più a lungo. La data prevista da Lunaria si basa solo sui cicli segnati.'],
        feel: ['L’assenza del flusso può preoccuparla, anche quando ha usato il contraccettivo in modo corretto.'],
        help: ['Se ha saltato delle pillole o ha avuto vomito o diarrea, un test di gravidanza toglie il dubbio.', 'Il farmacista o il medico possono dirle come proseguire.'],
        after: ['Se l’assenza si ripete e lei non la prevedeva, è utile parlarne con il medico.'],
      },
    },
  },

  hormones: {
    title: 'Gli ormoni, giorno per giorno',
    typical: (length) => `Andamento tipico in un ciclo di ${length} giorni. I valori di lei possono essere diversi: l’app non li misura.`,
    scale: 'Ogni ormone ha una scala propria. Le altezze di due curve non si possono confrontare.',
    names: { fsh: 'FSH', estrogeni: 'Estrogeni', lh: 'LH', progesterone: 'Progesterone' },
    trend: { basso: 'livello basso', sale: 'in aumento', massimo: 'al massimo', scende: 'in calo', intermedio: 'livello medio' },
    today: (day) => `Oggi, giorno ${day}`,
    late: 'Oggi è oltre l’ultimo giorno previsto di questo ciclo, quindi non compare sulla curva.',
    hormonal: 'Questo è un ciclo naturale. Con un contraccettivo ormonale gli ormoni di lei seguono un andamento diverso.',
    chart: (length) =>
      `Grafico di un ciclo tipico di ${length} giorni. L’FSH è un po’ più alto all’inizio e ha un picco a metà ciclo. Gli estrogeni raggiungono il massimo poco prima dell’ovulazione e risalgono in parte nella seconda metà. L’LH ha un solo picco, subito prima dell’ovulazione. Il progesterone sale dopo l’ovulazione e scende prima del flusso.`,
  },

  signals: {
    title: 'I segnali, spiegati',
    intro: 'Cause, durata abituale, rimedi e motivi per sentire un medico.',
    sections: { causes: 'Da che cosa dipende', duration: 'Quanto dura di solito', help: 'Che cosa aiuta', doctor: 'Quando sentire un medico' },
    others: 'Gli altri segnali',
    hormonal: 'Con un contraccettivo ormonale le cause e i tempi legati alle fasi naturali non valgono. Il resto della scheda resta utile.',
    texts: {
      dolori: {
        lead: 'I crampi mestruali sono molto comuni e di solito passano in pochi giorni.',
        causes: [
          'Durante la mestruazione l’utero si contrae per eliminare il suo rivestimento. Lo guidano le prostaglandine, sostanze che in alcune donne sono più abbondanti e rendono le contrazioni più dolorose.',
          'A volte il dolore ha un’altra origine, come endometriosi, adenomiosi, fibromi o una spirale al rame.',
          'Una fitta su un lato a metà ciclo può dipendere dall’ovulazione.',
        ],
        duration: [
          'I crampi iniziano con il flusso o poco prima. Sono più forti dopo circa 24 ore e si attenuano in due o tre giorni.',
          'Il dolore dell’ovulazione dura da pochi minuti a uno o due giorni.',
        ],
        help: [
          'Calore sul ventre, un bagno caldo, un massaggio leggero su pancia o schiena.',
          'Movimento dolce, come camminare o fare yoga.',
          'Un antidolorifico da banco, per esempio ibuprofene o paracetamolo, se lei può prenderlo. In caso di dubbio il farmacista sa consigliarla.',
        ],
        doctor: [
          'Se il dolore peggiora con il tempo, impedisce le attività normali o compare durante i rapporti o quando va in bagno.',
          'Se il flusso diventa più abbondante o irregolare, oppure ci sono perdite tra una mestruazione e l’altra.',
          'In giornata, se il dolore è improvviso e molto forte, se non passa con gli antidolorifici o se c’è febbre.',
        ],
      },
      testa: {
        lead: 'Il mal di testa può seguire il ciclo, soprattutto in chi soffre di emicrania.',
        causes: [
          'Poco prima del flusso gli estrogeni calano in fretta e questo può scatenare un attacco. Più della metà delle emicranie nelle donne arriva prima, durante o dopo la mestruazione.',
          'Contano anche pasti saltati, poco sonno, stress, alcol e troppa caffeina.',
        ],
        duration: [
          'Un’emicrania dura da poche ore a uno o due giorni. Un mal di testa comune può durare da mezz’ora a diversi giorni.',
        ],
        help: [
          'Una stanza buia e silenziosa, acqua, un panno freddo sulla fronte.',
          'Paracetamolo o ibuprofene ai primi sintomi, se lei può prenderli. L’uso per più di dieci giorni al mese può causare altri mal di testa.',
          'Un diario degli attacchi. I giorni che segni in Lunaria possono aiutarla a completarlo.',
        ],
        doctor: [
          'Se gli attacchi sono frequenti, durano a lungo o disturbano lavoro e vita quotidiana.',
          'Se prima dell’attacco vede lampi o linee a zigzag, o sente formicolii. È l’aura, e chi ne soffre deve dirlo al medico prima di usare la pillola combinata.',
          'Chiama subito i servizi di emergenza se il dolore è improvviso e fortissimo. Vale lo stesso se compaiono debolezza, confusione, difficoltà a parlare, perdita della vista, oppure febbre alta con collo rigido.',
        ],
      },
      stanchezza: {
        lead: 'Un calo di energia prima e durante il flusso è frequente.',
        causes: [
          'Nei giorni prima del ciclo la stanchezza è uno dei disturbi premestruali più comuni. Durante il flusso pesano il dolore e le notti interrotte.',
          'Un flusso molto abbondante può portare con il tempo a una carenza di ferro. La mancanza di sonno, lo stress e altre malattie possono dare lo stesso disturbo in qualunque momento del mese.',
        ],
        duration: [
          'Quella legata al ciclo compare negli ultimi giorni prima del flusso, a volte una o due settimane prima. Di solito passa entro pochi giorni dal suo inizio.',
        ],
        help: [
          'Orari di sonno regolari, da sei a nove ore per notte.',
          'Movimento costante e pasti regolari.',
          'Meno impegni in quei giorni. Prenditi una faccenda di casa senza aspettare che te lo chieda.',
        ],
        doctor: [
          'Se è stanca da qualche settimana senza un motivo chiaro o se la stanchezza limita la vita quotidiana.',
          'Se ha un flusso abbondante ed è pallida, ha il fiato corto o sente il cuore accelerato. Un esame del sangue può mostrare un’anemia.',
          'Se si aggiungono perdita di peso, umore basso, oppure russa e si sveglia senza fiato.',
        ],
      },
      sonno: {
        lead: 'Prima del ciclo il sonno può diventare più leggero.',
        causes: [
          'Nell’ultima parte del ciclo cambiano gli ormoni e il sonno può essere meno profondo. Ansia, crampi e tensione al seno possono svegliarla.',
          'Incidono anche caffeina, alcol, rumore e una stanza troppo calda.',
        ],
        duration: [
          'I disturbi legati al ciclo compaiono di solito nella settimana prima del flusso e finiscono poco dopo il suo inizio.',
          'Se durano tre mesi o più, si parla di insonnia cronica.',
        ],
        help: [
          'La stessa ora di sveglia tutti i giorni e un’ora tranquilla prima di dormire, senza schermi.',
          'Niente caffè, tè o alcol nelle sei ore prima di andare a letto.',
          'Una stanza fresca, buia e silenziosa. Se dormite insieme, adatta anche i tuoi orari.',
        ],
        doctor: [
          'Se le nuove abitudini non bastano, se il problema dura da mesi o se di giorno fatica a lavorare e a concentrarsi.',
          'Se insieme al sonno disturbato ci sono tristezza o ansia forti prima del ciclo. Se parla di farsi del male, resta con lei e chiama subito i servizi di emergenza.',
        ],
      },
      gonfiore: {
        lead: 'La pancia tesa prima e all’inizio del flusso è comune.',
        causes: [
          'In questi giorni il corpo può trattenere più liquidi. In uno studio su 62 donne la sensazione era più forte il primo giorno di flusso e più lieve nella settimana dopo la mestruazione.',
          'Fuori da questi giorni la causa più frequente è l’aria nell’intestino, per il cibo, la stitichezza o un’intolleranza.',
        ],
        duration: ['Può iniziare una o due settimane prima del flusso. Di solito passa entro pochi giorni dal suo inizio.'],
        help: [
          'Meno sale, bibite gassate e alcol. Acqua a sufficienza.',
          'Pasti piccoli e frequenti, mangiati con calma.',
          'Una passeggiata dopo cena e vestiti comodi. Evita i commenti sulla pancia.',
        ],
        doctor: [
          'Se il gonfiore è frequente, circa dodici giorni o più al mese, oppure non passa. Vale anche se si sente sazia subito, ha dolore al basso ventre o deve urinare più spesso. Le cause possibili sono molte e serve una visita per distinguerle.',
          'Se perde peso senza volerlo o nota sangue nelle feci.',
          'Subito, se il dolore è improvviso e forte, se vomita o se non riesce a urinare o ad andare in bagno.',
        ],
      },
      nausea: {
        lead: 'Può accompagnare i crampi nei primi giorni del flusso.',
        causes: [
          'Le prostaglandine che fanno contrarre l’utero agiscono anche su stomaco e intestino. Per questo insieme ai crampi possono arrivare nausea, stitichezza o diarrea.',
          'Fuori dal ciclo le cause sono molte: un virus, qualcosa che ha mangiato, un farmaco, l’emicrania, l’ansia. Anche una gravidanza.',
        ],
        duration: [
          'Quando dipende dai crampi segue i loro tempi: è più probabile il primo giorno e passa in due o tre.',
        ],
        help: [
          'Aria fresca, acqua a piccoli sorsi, una tisana di zenzero o di menta.',
          'Pasti piccoli e semplici. Meglio evitare i fritti e gli odori forti in cucina.',
          'Se deve prendere un antidolorifico, chiedete al farmacista quale è adatto a uno stomaco sensibile.',
        ],
        doctor: [
          'Se dura più di qualche giorno o si ripresenta spesso.',
          'Se il ciclo è in ritardo: un test di gravidanza chiarisce il dubbio.',
          'Subito, se ha un dolore forte alla pancia con il ciclo in ritardo, se vomita sangue o se non riesce a bere.',
        ],
      },
      schiena: {
        lead: 'I crampi possono estendersi alla parte bassa della schiena e alle cosce.',
        causes: [
          'Durante il flusso il dolore dell’utero può sentirsi anche nella schiena.',
          'Endometriosi e fibromi possono dare un dolore simile, a volte anche lontano dalla mestruazione.',
          'Il motivo può essere più semplice, come uno sforzo, una postura tenuta a lungo o un materasso scomodo.',
        ],
        duration: [
          'Il dolore legato al ciclo segue i crampi e si attenua in due o tre giorni.',
          'Un mal di schiena comune di solito migliora entro poche settimane.',
        ],
        help: [
          'Calore sulla zona dolente e un massaggio leggero, se le fa piacere.',
          'Movimento dolce: camminare aiuta più che restare a letto.',
          'Occupati tu della spesa e dei pesi in questi giorni.',
        ],
        doctor: [
          'Se non migliora in poche settimane, peggiora di notte o si accompagna a un calo di peso senza motivo.',
          'Se torna ogni mese e le impedisce le attività normali.',
          'Subito, se ha gambe deboli o insensibili, perde sensibilità intorno ai genitali o fatica a controllare vescica e intestino.',
        ],
      },
      seno: {
        lead: 'Prima del ciclo il seno può diventare teso, pesante e sensibile.',
        causes: [
          'Lo provocano i cambiamenti degli ormoni nella seconda metà del ciclo. Il fastidio riguarda di solito entrambi i lati e può arrivare fino all’ascella.',
          'Lo stesso sintomo può comparire con la pillola o all’inizio di una gravidanza.',
        ],
        duration: [
          'Può iniziare fino a due settimane prima del flusso e passa con la fine della mestruazione.',
        ],
        help: [
          'Un reggiseno della misura giusta, morbido anche di notte se lei lo preferisce.',
          'Un antidolorifico da banco, se può prenderlo.',
          'Un abbraccio può farle male. Chiedile come preferisce.',
        ],
        doctor: [
          'Se sente un nodulo, se la pelle si avvalla o se il capezzolo cambia forma o perde liquido.',
          'Se il dolore è sempre nello stesso punto oppure non segue il ciclo.',
          'Subito, se il seno è gonfio, caldo e arrossato e lei ha la febbre.',
        ],
      },
      acne: {
        lead: 'I brufoli prima del ciclo sono frequenti anche dopo l’adolescenza.',
        causes: [
          'Gli ormoni del ciclo influiscono sul sebo della pelle. In uno studio su 400 donne il 44% notava un peggioramento nei giorni prima della mestruazione.',
          'Anche la sindrome dell’ovaio policistico può causare acne, spesso con cicli irregolari.',
          'Le ricerche non hanno dimostrato che dipenda da scarsa igiene.',
        ],
        duration: [
          'Il peggioramento legato al ciclo comincia di solito nella settimana prima del flusso. I trattamenti chiedono pazienza e si giudicano dopo circa tre mesi.',
        ],
        help: [
          'Un detergente delicato due volte al giorno, senza strofinare.',
          'Benzoile perossido o acido salicilico, su consiglio del farmacista.',
          'Nessun commento sulla sua pelle, nemmeno per suggerire un rimedio. Se ne parla lei, ascolta.',
        ],
        doctor: [
          'Se i brufoli sono profondi, fanno male o lasciano cicatrici.',
          'Se i prodotti da banco non bastano dopo tre mesi.',
          'Se la pelle la fa stare male o la porta a evitare gli altri.',
        ],
      },
      voglie: {
        lead: 'Nei giorni prima del ciclo l’appetito può aumentare o cambiare.',
        causes: [
          'Le voglie sono fra i sintomi noti della sindrome premestruale. La causa precisa non è chiara.',
          'Una revisione di 15 gruppi di dati ha trovato che nella seconda metà del ciclo le donne mangiano in media circa 168 calorie in più al giorno. Gli autori avvertono che gli studi misurano in modi diversi.',
        ],
        duration: [
          'Di solito compaiono nella settimana prima del flusso e finiscono poco dopo il suo inizio.',
        ],
        help: [
          'Pasti piccoli e regolari, con uno spuntino se passano più di tre ore.',
          'Fai trovare ciò che le piace, insieme a qualcosa di sostanzioso.',
          'Nessuna battuta su quanto o che cosa mangia.',
        ],
        doctor: [
          'Se le capita di mangiare grandi quantità con la sensazione di non riuscire a fermarsi.',
          'Se il rapporto con il cibo o con il corpo la fa soffrire, in qualunque momento del mese.',
        ],
      },
    },
  },

  revised: (date) => `Testi rivisti il ${date}. Nessun medico li ha controllati.`,
};
