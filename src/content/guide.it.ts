import type { Phase } from '../domain/types';

export interface GuideSection {
  title: string;
  text: readonly string[];
}

/** Scheda completa di una fase: nome medico, definizione in breve e capitoli. */
export interface PhaseArticle {
  name: string;
  /** Senza la parola «fase», per la riga «Fase» del calendario. */
  short: string;
  lead: string;
  sections: readonly GuideSection[];
}

export interface Guide {
  title: string;
  /** Riga in Lei. */
  note: string;
  intro: readonly string[];
  phasesTitle: string;
  /** Giorni della fase in un ciclo di `length` giorni. */
  days: (from: number, to: number, length: number) => string;
  estimate: string;
  readAll: (name: string) => string;
  allPhases: string;
  previous: string;
  next: string;
  general: readonly GuideSection[];
  sourcesTitle: string;
  sources: readonly string[];
  disclaimer: string;
  phases: Record<Phase, PhaseArticle>;
}

/** Fonti: le stesse in ogni lingua. */
export const SOURCES = [
  'MSD Manual, Menstrual Cycle; Female Reproductive Endocrinology',
  'Office on Women’s Health (USA), Your menstrual cycle; Period problems; Premenstrual syndrome',
  'NHS (UK), Periods; Irregular periods; Period pain; Heavy periods; Ovulation pain; PMS; PMDD',
  'Reed & Carr, The Normal Menstrual Cycle and the Control of Ovulation, Endotext',
  'Häggström, WikiJournal of Medicine, 2014',
  'Bull et al., npj Digital Medicine, 2019',
  'Roney & Simmons, Hormones and Behavior, 2013',
  'Jones et al., Psychoneuroendocrinology, 2018',
  'Romans et al., Gender Medicine, 2012',
  'Tucker et al., Nutrition Reviews, 2024',
] as const;

/** «Le fasi del ciclo»: i fatti medici vengono dalle fonti in SOURCES. */
export const guideIt: Guide = {
  title: 'Le fasi del ciclo',
  note: 'Che cosa sono, che cosa cambia nel corpo e nell’umore.',
  intro: [
    'Il ciclo mestruale prepara il corpo a una possibile gravidanza. Si conta dal primo giorno di flusso al giorno prima del flusso successivo. La durata tipica è di 28 giorni e tra 21 e 35 rientra nella norma.',
    'L’ovulazione lo divide in due metà. Nella prima, la fase follicolare, un ovulo matura. Nella seconda, la fase luteale, l’utero si prepara ad accoglierlo.',
    'Lunaria distingue cinque momenti, perché i primi e gli ultimi giorni si fanno sentire di più. Per la medicina la mestruazione appartiene alla fase follicolare e i giorni premestruali appartengono alla fase luteale.',
  ],
  phasesTitle: 'Le cinque fasi',
  days: (from, to, length) => (from === to ? `Giorno ${from} in un ciclo di ${length}` : `Giorni ${from}-${to} in un ciclo di ${length}`),
  estimate: 'Stima basata sulla durata media dei suoi cicli.',
  readAll: (name) => `${name}: la scheda completa`,
  allPhases: 'Tutte le fasi',
  previous: 'Fase precedente',
  next: 'Fase successiva',
  general: [
    {
      title: 'Gli ormoni del ciclo',
      text: [
        'FSH: lo produce l’ipofisi, una ghiandola alla base del cervello. Fa crescere i follicoli, le piccole sacche dell’ovaio che contengono gli ovuli.',
        'LH: viene anch’esso dall’ipofisi. Il suo picco fa uscire l’ovulo dall’ovaio.',
        'Estrogeni: li producono soprattutto i follicoli. Ricostruiscono il rivestimento dell’utero e raggiungono il massimo poco prima dell’ovulazione.',
        'Progesterone: arriva dopo l’ovulazione. Rende il rivestimento dell’utero adatto a una gravidanza e alza di poco la temperatura del corpo.',
      ],
    },
    {
      title: 'Perché i giorni cambiano',
      text: [
        'La durata del ciclo dipende soprattutto dalla prima metà. In uno studio su oltre 600.000 cicli la fase follicolare è durata in media 17 giorni, con valori da 10 a 30. La fase luteale è durata in media 12 giorni, con valori da 7 a 17.',
        'Un ritardo dipende quindi spesso da un’ovulazione arrivata più tardi. Le date dell’app restano una stima.',
      ],
    },
    {
      title: 'Con un contraccettivo ormonale',
      text: [
        'Pillola, anello e cerotto di solito bloccano l’ovulazione. Gli ormoni restano più stabili e il flusso della pausa è una reazione alla sospensione del farmaco. Le fasi descritte qui non valgono.',
      ],
    },
    {
      title: 'Quando sentire un medico',
      text: [
        'Cicli più brevi di 21 giorni o più lunghi di 35, oppure irregolari dopo un periodo di regolarità.',
        'Nessuna mestruazione per tre mesi, o un ritardo con una possibile gravidanza.',
        'Flusso che dura più di 7 giorni, che richiede un cambio ogni una o due ore, o con coaguli più grandi di 2,5 cm.',
        'Perdite tra una mestruazione e l’altra o dopo un rapporto.',
        'Dolore che impedisce le attività normali o che gli antidolorifici da banco non calmano. Se è forte e improvviso, serve un medico in giornata.',
      ],
    },
  ],
  sourcesTitle: 'Fonti',
  sources: SOURCES,
  disclaimer: 'Queste schede danno informazioni generali e non sostituiscono il parere di un medico. Le date stimate non servono a evitare una gravidanza.',
  phases: {
    mestruale: {
      name: 'Fase mestruale',
      short: 'Mestruale',
      lead: 'È la mestruazione. L’utero elimina il rivestimento che aveva preparato nel ciclo precedente.',
      sections: [
        {
          title: 'Che cos’è',
          text: [
            'Il primo giorno di flusso è il giorno 1 del ciclo. Il flusso dura di solito da 2 a 7 giorni ed è più abbondante intorno al secondo.',
            'La perdita media è di circa 30 ml di sangue, l’equivalente di due cucchiai. Insieme al sangue escono i tessuti del rivestimento, chiamato endometrio.',
          ],
        },
        {
          title: 'Gli ormoni',
          text: [
            'Nel ciclo precedente non è iniziata una gravidanza, quindi estrogeni e progesterone sono scesi. Senza il loro sostegno l’endometrio si sfalda.',
            'Nello stesso momento l’FSH sale di poco e avvia la crescita di nuovi follicoli. Mentre un ciclo si chiude, il successivo è già cominciato.',
          ],
        },
        {
          title: 'Nel corpo',
          text: [
            'L’utero è un muscolo e si contrae per espellere il rivestimento. Da qui vengono i crampi al basso ventre, che possono arrivare alla schiena e alle cosce.',
            'Il dolore comincia di solito con il flusso, o poco prima, e dura fino a tre giorni. Possono aggiungersi mal di testa, stanchezza e disturbi intestinali.',
          ],
        },
        {
          title: 'Umore ed energia',
          text: [
            'I disturbi premestruali di solito si attenuano entro pochi giorni dall’inizio del flusso, quindi l’umore può migliorare già durante la mestruazione.',
            'Il dolore e il sonno interrotto pesano sull’energia. Chi ha crampi forti dorme spesso peggio in questi giorni.',
          ],
        },
        {
          title: 'Che cosa allevia il dolore',
          text: [
            'Il calore sul ventre, con una borsa dell’acqua calda avvolta in un panno o un bagno caldo.',
            'Il movimento leggero, come camminare, nuotare o fare yoga.',
            'Gli antidolorifici da banco, per esempio l’ibuprofene, se lei può prenderli.',
          ],
        },
        {
          title: 'Quando sentire un medico',
          text: [
            'Se il dolore le impedisce di lavorare o studiare, se peggiora di mese in mese o se il flusso è molto abbondante. Un dolore invalidante può avere una causa da curare, come l’endometriosi.',
          ],
        },
      ],
    },
    follicolare: {
      name: 'Fase follicolare',
      short: 'Follicolare',
      lead: 'Va dalla fine del flusso all’ovulazione. Nell’ovaio matura un ovulo e l’utero ricostruisce il suo rivestimento.',
      sections: [
        {
          title: 'Che cos’è',
          text: [
            'Prende il nome dai follicoli, le piccole sacche dell’ovaio che contengono gli ovuli. In ogni ciclo ne iniziano a crescere da 3 a 30. Di solito uno solo, il follicolo dominante, arriva a maturazione e gli altri si riassorbono.',
            'In medicina comincia il primo giorno di mestruazione. Lunaria la fa partire dalla fine del flusso, quando cambia il modo in cui lei si sente.',
            'È la fase più variabile: può durare pochi giorni o diverse settimane e decide la lunghezza di tutto il ciclo.',
          ],
        },
        {
          title: 'Gli ormoni',
          text: [
            'I follicoli in crescita producono estrogeni in quantità sempre maggiore. L’FSH scende e gli altri follicoli si fermano.',
            'Il progesterone resta basso per tutta la fase. Quando gli estrogeni restano alti abbastanza a lungo, l’ipofisi risponde con il picco di LH che porta all’ovulazione.',
          ],
        },
        {
          title: 'Nel corpo',
          text: [
            'Gli estrogeni ricostruiscono l’endometrio, che torna a ispessirsi. Crampi e gonfiore della mestruazione passano.',
            'Il muco del collo dell’utero aumenta e verso la fine della fase diventa più trasparente ed elastico.',
          ],
        },
        {
          title: 'Umore ed energia',
          text: [
            'Finiti il dolore e i disturbi premestruali, molte donne riferiscono più energia e un umore più stabile. Le differenze da persona a persona sono ampie.',
            'È un buon momento per i programmi impegnativi e per le conversazioni rimandate.',
          ],
        },
        {
          title: 'Desiderio',
          text: [
            'Il progesterone basso si associa a un desiderio più alto. Per molte donne il desiderio cresce verso la fine di questa fase.',
          ],
        },
      ],
    },
    ovulazione: {
      name: 'Ovulazione',
      short: 'Ovulazione',
      lead: 'L’ovaio rilascia l’ovulo maturo. È un momento breve, intorno al quale cadono i giorni fertili.',
      sections: [
        {
          title: 'Che cos’è',
          text: [
            'Il follicolo dominante si rompe e libera l’ovulo, che entra nella tuba. L’ovulo resta fecondabile per 12-24 ore.',
            'Avviene di solito circa due settimane prima della mestruazione successiva. Lunaria segna due giorni prima e due dopo la data stimata, perché il giorno esatto cambia da un ciclo all’altro.',
          ],
        },
        {
          title: 'Gli ormoni',
          text: [
            'Gli estrogeni raggiungono il massimo del ciclo e provocano un aumento rapido dell’LH. L’ovulo esce entro un giorno o poco più dall’inizio di questo aumento.',
            'Subito dopo gli estrogeni scendono e il progesterone comincia a salire. I test di ovulazione venduti in farmacia misurano l’LH.',
          ],
        },
        {
          title: 'Nel corpo',
          text: [
            'Il muco cervicale è abbondante, trasparente ed elastico, simile all’albume.',
            'Alcune donne sentono un dolore sordo o una fitta su un lato del basso ventre. Dura da pochi minuti a uno o due giorni e può cambiare lato da un mese all’altro.',
            'Dopo l’ovulazione la temperatura a riposo sale di circa mezzo grado e resta più alta fino al flusso successivo.',
          ],
        },
        {
          title: 'Fertilità',
          text: [
            'Gli spermatozoi sopravvivono da 3 a 5 giorni nel corpo femminile. I giorni fertili sono quindi circa sei: i cinque prima dell’ovulazione e il giorno stesso.',
            'La data può spostarsi anche in chi ha cicli regolari. Le stime dell’app non bastano per evitare una gravidanza.',
          ],
        },
        {
          title: 'Umore e desiderio',
          text: [
            'In diversi studi il desiderio è più alto a metà ciclo e diminuisce quando sale il progesterone. È una tendenza media: stanchezza, stress e intesa tra voi contano almeno quanto gli ormoni.',
            'Molte donne riferiscono in questi giorni più energia e più sicurezza di sé.',
          ],
        },
        {
          title: 'Quando sentire un medico',
          text: ['Se il dolore a metà ciclo è forte, torna spesso o non passa con un antidolorifico, oppure se compaiono perdite di sangue.'],
        },
      ],
    },
    luteale: {
      name: 'Fase luteale',
      short: 'Luteale',
      lead: 'È la seconda metà del ciclo, dall’ovulazione alla mestruazione successiva. Il corpo si prepara a una possibile gravidanza.',
      sections: [
        {
          title: 'Che cos’è',
          text: [
            'Dopo aver liberato l’ovulo, il follicolo si trasforma nel corpo luteo, una ghiandola temporanea di colore giallo. Il nome della fase viene dal latino luteus, giallo.',
            'Dura in media da 12 a 14 giorni ed è la parte più regolare del ciclo. Lunaria chiama luteali i primi giorni e tratta a parte gli ultimi sei, quelli premestruali.',
          ],
        },
        {
          title: 'Gli ormoni',
          text: [
            'Il corpo luteo produce progesterone in quantità crescente, con il massimo da 6 a 8 giorni dopo l’ovulazione. Anche gli estrogeni restano alti per buona parte della fase.',
            'Se l’ovulo è stato fecondato e si impianta, l’embrione produce hCG, l’ormone dei test di gravidanza, che tiene attivo il corpo luteo. In caso contrario il corpo luteo si spegne dopo circa due settimane, gli ormoni scendono e arriva la mestruazione.',
          ],
        },
        {
          title: 'Nel corpo',
          text: [
            'Il progesterone rende l’endometrio spesso e ricco di nutrienti. Il muco cervicale diventa denso e ostacola il passaggio degli spermatozoi.',
            'La temperatura a riposo resta più alta di circa mezzo grado. Estrogeni e progesterone dilatano i dotti del seno, che può diventare gonfio e sensibile.',
            'L’appetito può aumentare. Una revisione degli studi stima in media circa 170 calorie in più al giorno, con risultati diversi da una ricerca all’altra.',
          ],
        },
        {
          title: 'Umore ed energia',
          text: [
            'I primi giorni sono spesso tranquilli. Con il passare della settimana alcune donne si sentono più stanche o hanno più bisogno di calma.',
            'I disturbi premestruali possono iniziare già una o due settimane prima del flusso.',
          ],
        },
        {
          title: 'Desiderio',
          text: [
            'Il desiderio tende a scendere mentre il progesterone sale. In uno studio su 375 donne il progesterone è risultato l’ormone legato a questo calo. La vicinanza e le attenzioni restano gradite.',
          ],
        },
      ],
    },
    premestruale: {
      name: 'Fase premestruale',
      short: 'Premestruale',
      lead: 'Sono gli ultimi giorni della fase luteale. Gli ormoni scendono e possono comparire i disturbi che precedono il ciclo.',
      sections: [
        {
          title: 'Che cos’è',
          text: [
            'Lunaria indica così gli ultimi sei giorni prima della mestruazione prevista. Se il ciclo ritarda, la fase continua fino al primo giorno di flusso.',
            'Oltre nove donne su dieci notano almeno un segnale in questo periodo. Per la maggior parte è lieve.',
          ],
        },
        {
          title: 'Gli ormoni',
          text: [
            'Il corpo luteo smette di funzionare e progesterone ed estrogeni diminuiscono rapidamente. Il calo prepara il distacco dell’endometrio, cioè la mestruazione.',
            'I livelli ormonali sono simili tra chi sta bene e chi sta male. Cambia la sensibilità di ciascuna a queste variazioni.',
          ],
        },
        {
          title: 'Nel corpo',
          text: [
            'I segnali più comuni sono gonfiore, seno dolente, mal di testa, stanchezza, sonno disturbato, stitichezza o diarrea e voglia di certi cibi.',
            'I crampi possono iniziare un giorno o due prima del flusso.',
          ],
        },
        {
          title: 'Umore',
          text: [
            'Possono comparire irritabilità, tristezza, ansia o sbalzi d’umore. Si attenuano entro pochi giorni dall’inizio del flusso.',
            'Molte donne non notano cambiamenti d’umore. Una revisione di 47 studi non ha trovato prove chiare di un calo premestruale valido per tutte. Se lei è arrabbiata, chiedile il motivo e lascia il ciclo fuori dalla discussione.',
          ],
        },
        {
          title: 'Sindrome premestruale e PMDD',
          text: [
            'Si parla di sindrome premestruale, o PMS, quando i disturbi tornano nei giorni prima del flusso per almeno tre cicli di seguito e pesano sulla vita quotidiana.',
            'Il disturbo disforico premestruale, o PMDD, è una forma grave e riguarda meno del 5% delle donne in età fertile. Porta ansia, disperazione o rabbia tali da compromettere lavoro e relazioni. Si cura con farmaci e psicoterapia.',
          ],
        },
        {
          title: 'Che cosa aiuta',
          text: [
            'Attività fisica regolare, circa otto ore di sonno e pasti piccoli e frequenti.',
            'Meno caffeina, alcol e sale nelle due settimane prima del flusso.',
            'Un diario dei sintomi per due o tre cicli, utile anche al medico. I segnali che registri in Lunaria possono servire a lei per completarlo.',
          ],
        },
        {
          title: 'Quando sentire un medico',
          text: [
            'Se i disturbi le rendono difficile lavorare, dormire o stare con gli altri. Se parla di farsi del male o di non voler vivere, resta con lei e chiama subito i servizi di emergenza.',
          ],
        },
      ],
    },
  },
};
