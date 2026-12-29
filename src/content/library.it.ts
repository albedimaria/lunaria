import type { ArticleId, TopicId } from '../domain/library';
import type { GuideSection } from './guide.it';

export type Verdict = 'mito' | 'fatto' | 'inParte';
export type Evidence = 'buone' | 'limitate' | 'assenti';

export interface Article {
  title: string;
  lead: string;
  sections: readonly GuideSection[];
  /** Quanto è solida ogni affermazione. */
  evidence?: readonly { claim: string; level: Evidence; text: string }[];
  myths?: readonly { claim: string; verdict: Verdict; text: string }[];
  terms?: readonly { term: string; text: string }[];
}

export interface Library {
  title: string;
  /** Riga in Lei. */
  note: string;
  search: string;
  clearSearch: string;
  results: (n: number) => string;
  noResults: string;
  saved: string;
  save: string;
  unsave: string;
  more: string;
  topics: Record<TopicId, { title: string; note: string }>;
  evidenceTitle: string;
  evidenceNote: string;
  evidence: Record<Evidence, string>;
  verdict: Record<Verdict, string>;
  articles: Record<ArticleId, Article>;
}

/** Ultima revisione degli articoli. */
export const LIBRARY_REVISED = '2026-12-29';

const NHS = 'NHS (UK), ';
const OWH = 'Office on Women’s Health (USA), ';

/** Fonti di ogni articolo: le stesse in ogni lingua. Chi cambia un testo controlla la fonte. */
export const LIBRARY_SOURCES: Record<ArticleId, readonly string[]> = {
  mestruazione: [NHS + 'Periods', OWH + 'Your menstrual cycle', 'MSD Manual, Menstrual Cycle'],
  durata: [NHS + 'Periods; Heavy periods', OWH + 'Your menstrual cycle and your health; Period problems'],
  cambio: ['FDA (USA), The Facts on Tampons', OWH + 'Your menstrual cycle', NHS + 'Periods', 'Cleveland Clinic, Common Misconceptions About Tampons'],
  'perche-male': [NHS + 'Period pain', 'MSD Manual, Menstrual Cramps'],
  normale: [NHS + 'Heavy periods; Irregular periods; Missed or late periods; Bleeding between periods or after sex', OWH + 'Period problems'],
  pillola: [NHS + 'Combined pill; Progestogen-only pill', 'OMS, Family planning and contraception methods, 2025'],
  incinta: [NHS + 'Fertility in the menstrual cycle', 'Wilcox et al., BMJ, 2000', OWH + 'Your menstrual cycle'],
  'non-dire': ['Ussher & Perz, PLOS One, 2017', 'Romans et al., Gender Medicine, 2012', 'Endometriosis UK, Endometriosis and couples'],
  dismenorrea: [NHS + 'Period pain', 'MSD Manual, Menstrual Cramps', 'Armour et al., Cochrane, 2019', 'Jo & Lee, Scientific Reports, 2018'],
  endometriosi: [NHS + 'Endometriosis', 'OMS, Endometriosis, 2025', 'Endometriosis UK, Endometriosis and couples'],
  adenomiosi: [NHS + 'Adenomyosis'],
  fibromi: [NHS + 'Fibroids'],
  'ovaio-policistico': ['OMS, Polycystic ovary syndrome, 2026', NHS + 'Polyendocrine metabolic ovarian syndrome (PMOS)'],
  'sindrome-premestruale': [NHS + 'PMS', OWH + 'Premenstrual syndrome', 'MedlinePlus, Premenstrual Syndrome'],
  'disturbo-disforico': [NHS + 'Premenstrual dysphoric disorder (PMDD)', OWH + 'Premenstrual dysphoric disorder'],
  parlarne: ['Ussher & Perz, PLOS One, 2017', 'Endometriosis UK, Endometriosis and couples', NHS + 'PMS'],
  'finestra-fertile': [NHS + 'Fertility in the menstrual cycle', OWH + 'Your menstrual cycle; Trying to conceive', 'Wilcox et al., BMJ, 2000', 'Bull et al., npj Digital Medicine, 2019'],
  gravidanza: [NHS + 'Doing a pregnancy test; Missed or late periods; Ectopic pregnancy', 'Wilcox et al., BMJ, 2000'],
  metodi: [NHS + 'How well contraception works at preventing pregnancy', 'OMS, Family planning and contraception methods, 2025'],
  effetti: [NHS + 'Combined pill; Progestogen-only pill; IUS (hormonal coil); IUD (copper coil)', 'NHS Dumfries & Galloway, Progestogen-only implant', 'North Bristol NHS Trust, Post-birth contraception'],
  emergenza: [NHS + 'Emergency contraception; Combined pill: missed pills'],
  desiderio: ['Roney & Simmons, Hormones and Behavior, 2013', 'Jones et al., Psychoneuroendocrinology, 2018', NHS + 'Vaginal dryness'],
  'durante-la-mestruazione': ['Nemours KidsHealth, Can You Have Sex During a Period?', NHS + 'Fertility in the menstrual cycle', 'Cleveland Clinic, Common Misconceptions About Tampons'],
  'rapporti-dolorosi': [NHS + 'Vaginismus; Vaginal dryness; Endometriosis'],
  infezioni: [NHS + 'Thrush; Bacterial vaginosis; Urinary tract infections; Sexually transmitted infections', 'OMS, Family planning and contraception methods, 2025'],
  perdite: [NHS + 'Vaginal discharge'],
  scegliere: [OWH + 'Your menstrual cycle', 'FDA (USA), The Facts on Tampons; Menstrual cups', NHS + 'Periods'],
  'shock-tossico': ['FDA (USA), The Facts on Tampons', 'Cleveland Clinic, Common Misconceptions About Tampons'],
  sonno: [NHS + 'Insomnia; PMS', 'Sleep Foundation, PMS and Insomnia', OWH + 'Premenstrual syndrome'],
  alimentazione: [OWH + 'Premenstrual syndrome; Iron-deficiency anemia', 'Tucker et al., Nutrition Reviews, 2024', NHS + 'PMS; Breast pain'],
  movimento: ['Armour et al., Cochrane, 2019', NHS + 'Period pain; PMS'],
  'mito-o-fatto': [
    'Yang & Schank, Human Nature, 2006',
    'Bull et al., npj Digital Medicine, 2019; Wilcox et al., BMJ, 2000',
    'Do lunar phases influence menstruation?, 2013; The Relationship between the Lunar Phase, Menstrual Cycle Onset and Subjective Sleep Quality, IJERPH, 2021',
    'Romans et al., Gender Medicine, 2012',
    'Cleveland Clinic, Common Misconceptions About Tampons',
    'FDA (USA), Menstrual cups',
    NHS + 'Periods; Period pain; Irregular periods; Fertility in the menstrual cycle',
    'OMS, Family planning and contraception methods, 2025',
  ],
  glossario: ['MSD Manual, Menstrual Cycle; Female Reproductive Endocrinology', NHS + 'Health A to Z', OWH + 'Your menstrual cycle'],
};

export const libraryIt: Library = {
  title: 'Biblioteca',
  note: 'Mestruazione, dolore, fertilità, sesso, prodotti e falsi miti, spiegati con le fonti.',
  search: 'Cerca un argomento',
  clearSearch: 'Cancella la ricerca',
  results: (n) => (n === 1 ? 'Un articolo trovato' : `${n} articoli trovati`),
  noResults: 'Nessun articolo contiene queste parole. Prova con un termine solo.',
  saved: 'Salvati',
  save: 'Salva l’articolo',
  unsave: 'Togli dai salvati',
  more: 'Sullo stesso argomento',
  topics: {
    basi: { title: 'Le basi', note: 'Da leggere per primo.' },
    dolore: { title: 'Dolore e patologie', note: 'Crampi, endometriosi, adenomiosi, fibromi, ovaio policistico.' },
    premestruo: { title: 'Prima del ciclo', note: 'Sindrome premestruale, disturbo disforico, come parlarne.' },
    fertilita: { title: 'Fertilità e contraccezione', note: 'Giorni fertili, test, metodi, contraccezione d’emergenza.' },
    sesso: { title: 'Sesso e ciclo', note: 'Desiderio, mestruazione, dolore, infezioni.' },
    prodotti: { title: 'Perdite e prodotti', note: 'Che cosa è normale, che cosa scegliere, che cosa evitare.' },
    benessere: { title: 'Sonno, cibo e movimento', note: 'Che cosa aiuta, con la solidità delle prove.' },
    miti: { title: 'Mito o fatto', note: 'Sedici convinzioni diffuse, controllate.' },
    glossario: { title: 'Glossario', note: 'Le parole che trovi negli articoli e dal medico.' },
  },
  evidenceTitle: 'Quanto sono solide le prove',
  evidenceNote: 'Il livello è una nostra valutazione, basata sulle fonti in fondo alla pagina.',
  evidence: { buone: 'Prove buone', limitate: 'Prove limitate', assenti: 'Prove assenti' },
  verdict: { mito: 'Mito', fatto: 'Fatto', inParte: 'In parte' },
  articles: {
    mestruazione: {
      title: 'Che cos’è la mestruazione',
      lead: 'È il rivestimento dell’utero che si stacca ed esce, insieme a sangue, circa una volta al mese.',
      sections: [
        {
          title: 'Perché avviene',
          text: [
            'Nella prima parte del ciclo gli estrogeni fanno crescere il rivestimento dell’utero, che si chiama endometrio. Dopo l’ovulazione il progesterone lo rende pronto ad accogliere un ovulo fecondato.',
            'Se la gravidanza non inizia, i due ormoni calano. L’endometrio non serve più, si stacca e l’utero lo spinge fuori contraendosi.',
          ],
        },
        {
          title: 'Quando inizia e quando finisce',
          text: [
            'La prima mestruazione arriva in media verso i 12 anni e può comparire tra gli 8 e i 15. L’ultima cade di solito tra i 45 e i 55, con la menopausa.',
            'Durante la gravidanza le mestruazioni si fermano.',
          ],
        },
        {
          title: 'Come si conta il ciclo',
          text: [
            'Il giorno 1 è il primo giorno di flusso. Il ciclo dura fino al giorno prima del flusso successivo.',
            'La media è intorno ai 28 giorni. Per il servizio sanitario inglese è comune una durata tra 21 e 35. Altre fonti considerano normale quella tra 24 e 38.',
          ],
        },
      ],
    },
    durata: {
      title: 'Quanto dura e quanto sangue si perde',
      lead: 'Il flusso dura da 2 a 7 giorni, di solito circa 5. I primi due sono i più abbondanti.',
      sections: [
        {
          title: 'La quantità',
          text: [
            'In tutta la mestruazione si perdono fra 20 e 90 millilitri di sangue, cioè da uno a cinque cucchiai. La sensazione è spesso di perderne molto di più, perché il sangue è mescolato ad altri liquidi e tessuto.',
          ],
        },
        {
          title: 'Il colore',
          text: ['Il sangue è rosso vivo quando il flusso è intenso. Può essere rosa o marrone all’inizio e alla fine, quando scorre più lentamente.'],
        },
        {
          title: 'Quando è troppo',
          text: [
            'Il flusso è considerato abbondante se deve cambiare assorbente o tampone ogni una o due ore, se dura più di 7 giorni, se perde coaguli più grandi di 2,5 centimetri o se il sangue macchia vestiti e lenzuola.',
            'Con il tempo un flusso abbondante può portare ad anemia, con stanchezza e fiato corto. Vale la pena parlarne con un medico, perché le cure esistono.',
          ],
        },
      ],
    },
    cambio: {
      title: 'Assorbenti, tamponi e coppetta: ogni quanto si cambiano',
      lead: 'Ogni prodotto raccoglie il sangue in modo diverso e ha i suoi tempi.',
      sections: [
        {
          title: 'L’assorbente',
          text: ['Si attacca agli slip e assorbe il sangue all’esterno del corpo. Si cambia ogni poche ore, più spesso nei giorni intensi. Esistono misure più lunghe per la notte.'],
        },
        {
          title: 'Il tampone',
          text: [
            'È un piccolo cilindro di cotone o viscosa che si inserisce in vagina e assorbe il sangue lì. Si toglie tirando il filo.',
            'Si cambia ogni 4-8 ore e non deve restare più di 8 ore. Si sceglie l’assorbenza più bassa adatta al flusso, per ridurre il rischio di shock tossico.',
            'Per fare pipì non occorre toglierlo, perché l’urina esce da un’altra apertura.',
          ],
        },
        {
          title: 'La coppetta',
          text: ['È di silicone o gomma, si inserisce in vagina e raccoglie il sangue. Si svuota e si sciacqua almeno ogni 12 ore. Alla fine del ciclo si fa bollire e si conserva per il successivo.'],
        },
        {
          title: 'Gli slip mestruali',
          text: ['Hanno uno strato assorbente cucito all’interno. Molti si portano per un giorno intero e si lavano.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Chiedile quale prodotto usa, con marca e misura, e tienine una scorta a casa tua. Un cestino con il coperchio in bagno le risolve un problema che forse non ti ha mai detto.'],
        },
      ],
    },
    'perche-male': {
      title: 'Perché fa male',
      lead: 'Per staccare il suo rivestimento l’utero si contrae, e la contrazione può essere dolorosa.',
      sections: [
        {
          title: 'Che cosa succede',
          text: [
            'L’utero è un muscolo. Quando si contrae con forza schiaccia i vasi sanguigni vicini e per un momento riceve meno ossigeno: da qui nasce il dolore.',
            'A guidare le contrazioni sono le prostaglandine. Chi ne produce di più sente crampi più forti.',
          ],
        },
        {
          title: 'Come si sente',
          text: ['Il dolore può arrivare a ondate o restare fisso. Parte dal basso ventre e può estendersi alla schiena e alle cosce. A volte si aggiungono nausea, mal di testa o diarrea.'],
        },
        {
          title: 'Quanto è comune',
          text: ['Più della metà delle donne ha qualche dolore durante il ciclo. Secondo il Manuale MSD, per almeno tre su dieci i crampi interferiscono con la vita quotidiana.'],
        },
        {
          title: 'Che cosa aiuta',
          text: ['Una borsa dell’acqua calda, un bagno caldo, un massaggio, movimento leggero e un antidolorifico adatto a lei. L’articolo sul dolore mestruale spiega quando serve un medico.'],
        },
      ],
    },
    normale: {
      title: 'Che cosa è normale e che cosa no',
      lead: 'La normalità ha margini ampi. Contano soprattutto i cambiamenti rispetto alle sue abitudini.',
      sections: [
        {
          title: 'Rientra nella norma',
          text: [
            'Un ciclo tra 21 e 35 giorni, con differenze di qualche giorno da un mese all’altro. Alcune fonti arrivano a 38. Un flusso da 2 a 7 giorni.',
            'Crampi che passano in due o tre giorni e rispondono a calore o antidolorifici. Sangue marrone all’inizio o alla fine.',
          ],
        },
        {
          title: 'Merita una visita',
          text: [
            'Cicli più corti di 21 giorni o più lunghi di 35, oppure tre mestruazioni saltate di fila.',
            'Un flusso che dura più di 7 giorni o la obbliga a cambiarsi ogni una o due ore.',
            'Un dolore che le impedisce lavoro, studio o sonno, oppure che peggiora con i mesi.',
            'Sangue tra una mestruazione e l’altra o dopo un rapporto: va controllato in ogni caso.',
          ],
        },
        {
          title: 'Richiede aiuto subito',
          text: ['Un dolore forte alla pancia con il ciclo in ritardo, soprattutto se si aggiungono perdite di sangue o svenimento. Può essere una gravidanza fuori dall’utero.'],
        },
        {
          title: 'Perché un ciclo può saltare',
          text: ['Gravidanza, stress, cambi di peso, troppo esercizio, contraccettivi ormonali, problemi della tiroide, ovaio policistico e avvicinarsi della menopausa sono le cause più comuni.'],
        },
      ],
    },
    pillola: {
      title: 'Che cosa cambia con la pillola',
      lead: 'La pillola combinata blocca l’ovulazione. Le fasi naturali del ciclo non ci sono più.',
      sections: [
        {
          title: 'Il sangue della pausa',
          text: [
            'Con molte pillole si prendono 21 compresse e poi si fa una pausa di 7 giorni, oppure si passa a compresse senza ormoni. In quei giorni arriva di solito un sanguinamento.',
            'Lo provoca il calo degli ormoni contenuti nelle compresse. Somiglia a una mestruazione, spesso più leggera e meno dolorosa.',
            'Alcune donne accorciano la pausa o la saltano, d’accordo con il medico o il farmacista.',
          ],
        },
        {
          title: 'Quando protegge',
          text: [
            'Se si inizia entro il quinto giorno del ciclo, protegge subito. Se si inizia più tardi, servono 7 giorni e nel frattempo occorre il preservativo.',
            'Vomito entro 3 ore dalla compressa, diarrea per più di 24 ore e alcuni farmaci possono ridurne l’effetto. Il foglietto illustrativo e il farmacista dicono che cosa fare.',
          ],
        },
        {
          title: 'Che cosa non fa',
          text: ['Non protegge dalle infezioni sessualmente trasmissibili. Non causa infertilità: dopo la sospensione la fertilità torna, di solito entro circa un mese.'],
        },
        {
          title: 'La minipillola',
          text: ['Contiene solo progestinico. Con questa pillola il sanguinamento può diventare irregolare, più leggero o fermarsi.'],
        },
        {
          title: 'In Lunaria',
          text: ['Se lei usa un contraccettivo ormonale, attiva l’opzione nelle Impostazioni. L’app smette di stimare ovulazione e fasi.'],
        },
      ],
    },
    incinta: {
      title: 'Quando può restare incinta',
      lead: 'La gravidanza è più probabile nei giorni intorno all’ovulazione. Nessun giorno del ciclo la esclude del tutto.',
      sections: [
        {
          title: 'Perché proprio quei giorni',
          text: [
            'L’ovulo vive al massimo 24 ore. Gli spermatozoi possono sopravvivere nel corpo fino a 7 giorni, quindi un rapporto avvenuto prima dell’ovulazione può portare a una gravidanza.',
            'L’ovulazione cade di solito da 10 a 16 giorni prima della mestruazione successiva.',
          ],
        },
        {
          title: 'Perché non si può prevedere con certezza',
          text: [
            'L’ovulazione si sposta anche nelle donne con cicli regolari. In uno studio su 221 donne, solo nel 30% i giorni fertili cadevano tutti tra il giorno 10 e il giorno 17.',
            'Le date in Lunaria sono stime e non servono a evitare una gravidanza.',
          ],
        },
        {
          title: 'Durante la mestruazione',
          text: ['È possibile, anche se meno probabile. Con un ciclo corto l’ovulazione può arrivare pochi giorni dopo la fine del flusso, e gli spermatozoi possono essere ancora lì.'],
        },
        {
          title: 'Se non cercate un figlio',
          text: ['Serve un metodo contraccettivo in tutti i giorni del mese. La contraccezione riguarda entrambi: informati, chiedi, dividi la spesa.'],
        },
      ],
    },
    'non-dire': {
      title: 'Che cosa evitare di dire',
      lead: 'Alcune frasi chiudono la conversazione. Altre la aprono.',
      sections: [
        {
          title: '«Hai il ciclo?», durante una discussione',
          text: ['Sposta l’attenzione da ciò che lei dice al suo corpo. Il motivo per cui è arrabbiata resta valido in qualunque giorno del mese. Rispondi al contenuto.'],
        },
        {
          title: '«Tutte le donne ce l’hanno»',
          text: ['Il dolore cambia molto da persona a persona. Meglio chiedere: «Quanto è forte oggi?».'],
        },
        {
          title: '«Sei in quel periodo del mese»',
          text: ['L’umore prima del ciclo varia molto. In una revisione di 47 studi, solo il 14,9% collegava l’umore negativo alla sola fase premestruale.'],
        },
        {
          title: '«L’app dice che…»',
          text: ['Le previsioni sono medie. Usale per organizzarti tu, e lascia a lei il racconto di come sta.'],
        },
        {
          title: 'Che cosa dire',
          text: [
            '«Ti va compagnia o preferisci stare tranquilla?» «Vuoi che ci pensi io, stasera?» «Che cosa ti ha aiutato l’ultima volta?»',
            'In uno studio sulla sindrome premestruale, le coppie che ne avevano parlato insieme a una psicologa riferivano più comprensione e un rapporto migliore.',
          ],
        },
      ],
    },
    dismenorrea: {
      title: 'Dolore mestruale',
      lead: 'I medici lo chiamano dismenorrea. Quando limita la vita quotidiana merita una visita.',
      sections: [
        {
          title: 'Due tipi',
          text: [
            'La dismenorrea primaria dipende dalle contrazioni dell’utero e non nasconde una malattia. Compare di solito nei primi anni di mestruazioni e tende ad attenuarsi con l’età.',
            'Quella secondaria ha una causa precisa, come endometriosi, adenomiosi o fibromi. Spesso inizia più tardi e peggiora con il tempo.',
          ],
        },
        {
          title: 'I tempi',
          text: ['Il dolore primario comincia con il flusso o poco prima, è più forte dopo circa 24 ore e passa in due o tre giorni.'],
        },
        {
          title: 'Che cosa aiuta',
          text: [
            'Il calore sul ventre riduce il dolore in diversi studi. L’esercizio regolare, circa tre volte alla settimana, può ridurlo molto: una revisione Cochrane su 854 donne lo indica, con prove di bassa qualità.',
            'Gli antinfiammatori come l’ibuprofene agiscono sulle prostaglandine e funzionano meglio se presi all’inizio del dolore. Non vanno bene per tutte: decide lei con il medico o il farmacista.',
            'Se non basta, il medico può proporre un altro antidolorifico o un contraccettivo ormonale.',
          ],
        },
        {
          title: 'Quando sentire un medico',
          text: [
            'Se il dolore peggiora, ferma le attività normali, compare nei rapporti o quando va in bagno, oppure se si aggiungono perdite tra un ciclo e l’altro.',
            'In giornata, se è molto forte e gli antidolorifici non fanno effetto.',
          ],
        },
      ],
    },
    endometriosi: {
      title: 'Endometriosi',
      lead: 'Un tessuto simile al rivestimento dell’utero cresce in altre parti del corpo. Riguarda circa una donna su dieci.',
      sections: [
        {
          title: 'Che cosa si prova',
          text: [
            'Dolore mestruale molto forte, flusso abbondante, dolore durante o dopo i rapporti, dolore quando va in bagno nei giorni del ciclo. Molte donne si sentono sfinite.',
            'Alcune hanno sintomi lievi o nessuno.',
          ],
        },
        {
          title: 'Perché la diagnosi tarda',
          text: ['Secondo l’Organizzazione mondiale della sanità passano in media da 4 a 12 anni. Spesso il dolore viene considerato normale, da chi lo prova e da chi lo ascolta.'],
        },
        {
          title: 'Le cure',
          text: [
            'Una cura definitiva non esiste. Antidolorifici, terapie ormonali e chirurgia possono ridurre i sintomi.',
            'L’endometriosi può rendere più difficile una gravidanza. Molte donne che ne soffrono restano comunque incinte.',
          ],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: [
            'Credile quando descrive il dolore. Proponiti per accompagnarla alle visite e chiedile se vuole che prenda appunti.',
            'Aiutala, se le fa piacere, a tenere un diario dei sintomi: al medico serve. Lo storico di Lunaria può essere un punto di partenza.',
            'Se i rapporti le fanno male, fermatevi e parlatene. L’intimità ha molte forme.',
            'La malattia pesa anche su di te. Parlane con lei e con qualcuno di cui ti fidi.',
          ],
        },
      ],
    },
    adenomiosi: {
      title: 'Adenomiosi',
      lead: 'Il rivestimento dell’utero cresce dentro la sua parete muscolare. È più frequente dopo i 35 anni.',
      sections: [
        {
          title: 'Che cosa si prova',
          text: ['Mestruazioni dolorose e abbondanti, dolore al basso ventre anche in altri giorni, dolore nei rapporti. Alcune donne non hanno sintomi.'],
        },
        {
          title: 'Differenza con l’endometriosi',
          text: ['Nell’endometriosi il tessuto cresce fuori dall’utero, nell’adenomiosi resta nella sua parete.'],
        },
        {
          title: 'Le cure',
          text: [
            'Antinfiammatori, spirale ormonale e altri ormoni riducono dolore e flusso. L’asportazione dell’utero risolve la malattia e si valuta solo se le altre cure non bastano.',
            'L’adenomiosi può rendere più difficile iniziare o portare avanti una gravidanza.',
          ],
        },
        {
          title: 'Quando sentire un medico',
          text: ['Se il flusso è così abbondante o doloroso da condizionare le giornate, o se il dolore torna fuori dal ciclo.'],
        },
      ],
    },
    fibromi: {
      title: 'Fibromi',
      lead: 'Sono crescite benigne nella parete dell’utero o intorno a essa. Molte donne li hanno senza saperlo.',
      sections: [
        {
          title: 'Che cosa si prova',
          text: ['Spesso niente. Quando danno sintomi, i più comuni sono flusso abbondante, dolore al ventre o alla schiena, bisogno frequente di urinare, stitichezza e fastidio nei rapporti.'],
        },
        {
          title: 'Chi li ha più spesso',
          text: ['Sono più frequenti nelle donne di origine africana e asiatica e in chi ha una madre o una sorella che li ha avuti.'],
        },
        {
          title: 'Le cure',
          text: ['Senza sintomi di solito basta controllarli. Negli altri casi ci sono farmaci che riducono il flusso o le dimensioni, e interventi diversi secondo la posizione e il desiderio di una gravidanza.'],
        },
        {
          title: 'Fibromi e gravidanza',
          text: ['Nella maggior parte dei casi non la impediscono.'],
        },
      ],
    },
    'ovaio-policistico': {
      title: 'Sindrome dell’ovaio policistico',
      lead: 'È un disturbo ormonale comune: riguarda dal 10 al 13% delle donne in età fertile, e molte non lo sanno.',
      sections: [
        {
          title: 'Come si riconosce',
          text: [
            'I segni principali sono tre: cicli irregolari o assenti, livelli alti di ormoni androgeni e un aspetto particolare delle ovaie all’ecografia. Per la diagnosi ne bastano due.',
            'Gli androgeni possono causare acne e peli su viso o corpo. Il nome inganna, perché le cisti possono mancare. Alcune fonti inglesi oggi usano un nome nuovo, PMOS.',
          ],
        },
        {
          title: 'Che cosa comporta',
          text: [
            'L’ovulazione può essere rara, e questo rende le previsioni di Lunaria poco affidabili. Una gravidanza può richiedere più tempo e spesso le cure aiutano.',
            'Nel lungo periodo aumentano i rischi di diabete, problemi cardiovascolari e tumore dell’utero, quindi i controlli servono.',
          ],
        },
        {
          title: 'Le cure',
          text: ['Non esiste una cura definitiva. Movimento, alimentazione, pillola, metformina e altri farmaci si scelgono secondo i sintomi e i progetti di lei.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Evita commenti su peso, pelle e peli. Se cambia abitudini, cambiale insieme a lei.'],
        },
      ],
    },
    'sindrome-premestruale': {
      title: 'Sindrome premestruale',
      lead: 'È un insieme di disturbi fisici ed emotivi che torna nei giorni prima del flusso.',
      sections: [
        {
          title: 'I tempi',
          text: ['I sintomi compaiono nei giorni prima del ciclo, in più mesi di seguito, e finiscono entro circa quattro giorni dall’inizio del flusso. Se durano tutto il mese la causa può essere un’altra.'],
        },
        {
          title: 'Che cosa può sentire',
          text: [
            'Irritabilità, ansia, tristezza, stanchezza, sonno disturbato, gonfiore, seno dolente, mal di testa, brufoli, appetito diverso. Ogni donna ha i suoi, e possono cambiare di mese in mese.',
            'Più di nove donne su dieci notano almeno un sintomo. Per la maggior parte resta gestibile.',
          ],
        },
        {
          title: 'Che cosa aiuta',
          text: [
            'Esercizio regolare, circa 8 ore di sonno, pasti piccoli e frequenti, meno alcol, caffeina e sale. Un antidolorifico per i dolori, se può prenderlo.',
            'Un diario di almeno due cicli aiuta il medico a riconoscere la sindrome.',
            'Se non basta, il medico può proporre terapia cognitivo-comportamentale, pillola combinata o alcuni antidepressivi.',
          ],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Alleggerisci quei giorni: una cena pronta, un impegno spostato, meno rumore. Quando il ciclo è passato, chiedile che cosa le è stato utile.'],
        },
      ],
    },
    'disturbo-disforico': {
      title: 'Disturbo disforico premestruale',
      lead: 'È una forma molto più grave della sindrome premestruale, riconosciuta dalla medicina.',
      sections: [
        {
          title: 'La differenza',
          text: [
            'I sintomi iniziano una o due settimane prima del flusso e migliorano entro pochi giorni dal suo inizio. Compromettono lavoro, studio e relazioni.',
            'Prevalgono quelli emotivi: tristezza profonda, ansia, rabbia, senso di essere sopraffatta. Riguarda fino al 5% delle donne in età fertile.',
          ],
        },
        {
          title: 'Da che cosa dipende',
          text: ['La causa precisa non è nota. L’ipotesi più accreditata è una sensibilità particolare ai normali cambiamenti ormonali del ciclo. Il carattere non c’entra.'],
        },
        {
          title: 'Le cure',
          text: ['Terapia psicologica, antidepressivi presi ogni giorno o solo in una parte del ciclo, alcune pillole anticoncezionali. Molte donne migliorano con la cura giusta.'],
        },
        {
          title: 'Se parla di farsi del male',
          text: ['Il disturbo può portare pensieri di suicidio. Prendili sul serio, resta con lei e chiama subito i servizi di emergenza. In Italia il numero è 112.'],
        },
      ],
    },
    parlarne: {
      title: 'Come parlarne',
      lead: 'Una conversazione in un giorno tranquillo vale più di molte attenzioni nel giorno sbagliato.',
      sections: [
        {
          title: 'Quando',
          text: ['Scegli un momento sereno, lontano dai giorni difficili e da una discussione. Dille perché vuoi capire e chiedile se le va di parlarne.'],
        },
        {
          title: 'Che cosa chiedere',
          text: [
            '«Come te ne accorgi quando sta per arrivare?» «Che cosa ti pesa di più in quei giorni?» «Preferisci che ti chieda come stai o che aspetti?»',
            'La sua scheda in Lunaria raccoglie queste domande. Potete compilarla insieme.',
          ],
        },
        {
          title: 'Come ascoltare',
          text: [
            'Lascia finire. Evita di proporre subito un rimedio: chiedi prima se cerca una soluzione o solo ascolto.',
            'Di’ anche tu che cosa provi e di che cosa hai bisogno. Nessuno dei due deve indovinare.',
          ],
        },
        {
          title: 'Che cosa dicono gli studi',
          text: ['In una ricerca su 83 donne con disturbi premestruali seri, l’84% di chi aveva fatto la terapia in coppia riferiva che il partner capiva meglio. Tra chi l’aveva fatta da sola era il 39%.'],
        },
        {
          title: 'Se preferisce di no',
          text: ['Rispetta la scelta. Puoi leggere, prenderti cura delle cose di casa ed essere disponibile quando vorrà.'],
        },
      ],
    },
    'finestra-fertile': {
      title: 'La finestra fertile',
      lead: 'Sono i giorni in cui un rapporto può portare a una gravidanza: quelli prima dell’ovulazione e quello dell’ovulazione.',
      sections: [
        {
          title: 'Come si calcola',
          text: [
            'L’ovulo si può fecondare per 12-24 ore. Gli spermatozoi resistono di solito da 3 a 5 giorni, a volte fino a 7. Per questo la finestra si apre prima dell’ovulazione.',
            'Le probabilità sono più alte nei tre giorni che precedono l’ovulazione e nel giorno stesso.',
          ],
        },
        {
          title: 'Quando arriva l’ovulazione',
          text: [
            'In uno studio su oltre 612.000 cicli, l’ovulazione arrivava in media intorno al giorno 17 e solo il 13% dei cicli durava 28 giorni.',
            'Contare 14 giorni dall’inizio del flusso porta quindi spesso fuori strada.',
          ],
        },
        {
          title: 'I segni',
          text: ['Prima dell’ovulazione le perdite diventano più abbondanti, chiare ed elastiche. Qualcuna sente una fitta su un lato. Nessuno di questi segni indica il giorno esatto.'],
        },
        {
          title: 'Se cercate un figlio',
          text: ['Rapporti ogni due o tre giorni per tutto il mese danno buone probabilità senza bisogno di calcoli. La maggior parte delle coppie ci riesce entro un anno. Oltre quel tempo è utile una visita per entrambi.'],
        },
      ],
    },
    gravidanza: {
      title: 'Rischio di gravidanza e test',
      lead: 'Se il ciclo tarda e c’è stato un rapporto, un test chiarisce il dubbio.',
      sections: [
        {
          title: 'Quando fare il test',
          text: [
            'Dal primo giorno di ritardo. Se non sa quando aspettarsi il ciclo, almeno 21 giorni dopo l’ultimo rapporto non protetto.',
            'Un risultato positivo è quasi sempre corretto. Uno negativo è meno sicuro se il test è stato fatto presto: si ripete dopo qualche giorno.',
          ],
        },
        {
          title: 'Quando il rischio c’è',
          text: ['Dopo un rapporto senza contraccezione, con un preservativo rotto o con pillole dimenticate. Vale in qualunque momento del ciclo.'],
        },
        {
          title: 'Un ritardo senza gravidanza',
          text: ['Stress, malattie, viaggi, cambi di peso e molto sport possono spostare il ciclo. Dopo tre mestruazioni saltate serve un medico, anche con un test negativo.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Evita pressioni e battute. Offriti di comprare il test e di esserci quando lo fa, se lei vuole. Qualunque sia il risultato, la prima domanda riguarda lei.'],
        },
        {
          title: 'Quando serve aiuto subito',
          text: ['Dolore forte alla pancia, soprattutto da un lato, con perdite di sangue, svenimento o dolore alla spalla. Chiamate i servizi di emergenza.'],
        },
      ],
    },
    metodi: {
      title: 'I metodi contraccettivi',
      lead: 'Tra uso perfetto e uso reale c’è differenza. I metodi che non chiedono di ricordarsene sono i più affidabili.',
      sections: [
        {
          title: 'Che cosa significano i numeri',
          text: ['Un’efficacia del 91% significa che in un anno restano incinte circa 9 donne su 100 tra quelle che usano il metodo. Le percentuali più basse descrivono l’uso reale, con dimenticanze ed errori.'],
        },
        {
          title: 'Si mettono e durano anni',
          text: ['Impianto sottocutaneo, spirale ormonale e spirale al rame superano il 99% anche nell’uso reale. Durano da 3 a 10 anni secondo il tipo e si possono togliere prima.'],
        },
        {
          title: 'Chiedono attenzione',
          text: ['L’iniezione arriva al 94% nell’uso reale. Pillola, minipillola, cerotto e anello arrivano al 91%. Usati alla perfezione superano tutti il 99%.'],
        },
        {
          title: 'Si usano al momento',
          text: ['Il preservativo maschile protegge all’82% nell’uso reale e al 98% nell’uso corretto. Quello femminile al 79% e al 95%.'],
        },
        {
          title: 'Metodi naturali e coito interrotto',
          text: ['I metodi basati sull’osservazione della fertilità si fermano intorno al 76% nell’uso reale. Le stime di Lunaria non sono un contraccettivo. Il coito interrotto non è considerato un metodo affidabile.'],
        },
        {
          title: 'Le infezioni',
          text: ['Solo il preservativo protegge anche dalle infezioni sessualmente trasmissibili. Si può usare insieme a un altro metodo.'],
        },
        {
          title: 'La scelta',
          text: ['Il metodo agisce quasi sempre sul corpo di lei, quindi decide lei. Tu puoi informarti, accompagnarla e dividere i costi.'],
        },
      ],
    },
    effetti: {
      title: 'Come i contraccettivi cambiano il ciclo',
      lead: 'Molti metodi modificano il flusso. Sapere che cosa aspettarsi evita preoccupazioni.',
      sections: [
        {
          title: 'Pillola, cerotto e anello',
          text: ['Il sanguinamento diventa regolare, di solito più leggero e meno doloroso. Nei primi mesi possono comparire piccole perdite in altri giorni.'],
        },
        {
          title: 'Minipillola',
          text: ['Il flusso può diventare più leggero, più frequente, irregolare o fermarsi. Brufoli e seno dolente possono comparire all’inizio e passano di solito in qualche mese.'],
        },
        {
          title: 'Spirale ormonale',
          text: ['Il flusso diventa più leggero, breve e meno doloroso, e in alcune donne scompare. Per questo si usa anche come cura delle mestruazioni abbondanti.'],
        },
        {
          title: 'Impianto e iniezione',
          text: [
            'Con l’impianto il sanguinamento è imprevedibile. Circa una donna su cinque non ha più mestruazioni, una su quattro ha perdite frequenti o prolungate.',
            'Con l’iniezione il flusso si alleggerisce o si ferma. Dopo la sospensione la fertilità può tornare con un ritardo fino a un anno.',
          ],
        },
        {
          title: 'Spirale al rame',
          text: ['Non contiene ormoni e il ciclo naturale continua. Il flusso può essere più abbondante e doloroso, soprattutto nei primi mesi.'],
        },
        {
          title: 'Quando sentire un medico',
          text: ['Se il sanguinamento la disturba, dura molto o compare dopo i rapporti. Spesso si può cambiare metodo.'],
        },
      ],
    },
    emergenza: {
      title: 'Contraccezione d’emergenza',
      lead: 'Serve dopo un rapporto non protetto o un errore. Prima si usa, più funziona.',
      sections: [
        {
          title: 'Le tre possibilità',
          text: [
            'La pillola a base di levonorgestrel si prende entro 72 ore, quella a base di ulipristal acetato entro 120.',
            'La spirale al rame, inserita da un medico entro 5 giorni, è il metodo più efficace.',
          ],
        },
        {
          title: 'Dove si trova',
          text: ['Le regole cambiano da un paese all’altro. Il farmacista sa dire quale pillola è adatta e se serve una ricetta.'],
        },
        {
          title: 'Dopo',
          text: ['Il ciclo può arrivare qualche giorno prima o dopo. Se vomita poco dopo averla presa, deve chiedere al farmacista. Se il ciclo tarda, serve un test.'],
        },
        {
          title: 'Pillole dimenticate',
          text: ['Che cosa fare dipende dal tipo di pillola, da quante ne ha saltate e dalla settimana. Il foglietto illustrativo o il farmacista danno la risposta giusta per la sua.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Il tempo conta: accompagnala in farmacia, dividi la spesa e resta nei paraggi nelle ore dopo.'],
        },
      ],
    },
    desiderio: {
      title: 'Il desiderio durante il ciclo',
      lead: 'In media il desiderio sale verso l’ovulazione e scende nella seconda metà del ciclo. Ogni donna fa storia a sé.',
      sections: [
        {
          title: 'Che cosa dicono gli studi',
          text: [
            'Ricerche che hanno misurato gli ormoni giorno per giorno trovano un legame positivo con gli estrogeni e uno negativo con il progesterone. I risultati non sono tutti concordi.',
            'Sono effetti piccoli, calcolati come media. Non dicono che cosa vuole lei stasera.',
          ],
        },
        {
          title: 'Che cos’altro conta',
          text: ['Stanchezza, stress, dolore, qualità del rapporto e fiducia hanno il loro peso in qualunque fase.'],
        },
        {
          title: 'Nei giorni di calo',
          text: ['Un abbraccio può restare un abbraccio. Se lei sa che la tenerezza non porta per forza ad altro, la cercherà con più libertà.'],
        },
        {
          title: 'Con i contraccettivi ormonali',
          text: ['Il desiderio può aumentare, diminuire o restare uguale. Se cambia dopo l’inizio di un metodo e a lei dispiace, può parlarne con il medico.'],
        },
        {
          title: 'La regola che vale sempre',
          text: ['Il termometro di Lunaria suggerisce un tono. Il consenso si chiede a lei, in qualunque fase.'],
        },
      ],
    },
    'durante-la-mestruazione': {
      title: 'L’intimità durante la mestruazione',
      lead: 'Dal punto di vista della salute è possibile. Conta che entrambi siate a vostro agio.',
      sections: [
        {
          title: 'Se ne ha voglia',
          text: ['Alcune donne la desiderano in quei giorni, altre preferiscono evitarla. Chiedilo una volta, con semplicità, e accetta la risposta senza insistere.'],
        },
        {
          title: 'La protezione serve',
          text: [
            'Una gravidanza è possibile anche in questi giorni.',
            'Alcune infezioni sessualmente trasmissibili si trasmettono più facilmente durante il flusso. Il preservativo protegge da entrambe le cose.',
          ],
        },
        {
          title: 'Consigli pratici',
          text: [
            'Un asciugamano scuro e la doccia vicina risolvono quasi tutto.',
            'Il tampone va tolto prima: può essere spinto in fondo e diventare difficile da recuperare.',
            'Se lei ha dolore, scegliete la vicinanza e rimandate il resto.',
          ],
        },
      ],
    },
    'rapporti-dolorosi': {
      title: 'Quando i rapporti fanno male',
      lead: 'Il dolore nei rapporti è un sintomo. Ha cause precise e nella maggior parte dei casi si cura.',
      sections: [
        {
          title: 'Le cause più comuni',
          text: [
            'Secchezza, per poca eccitazione, allattamento, menopausa o alcuni contraccettivi. Infezioni, come la candida. Irritazione per saponi o preservativi.',
            'Un dolore più profondo può dipendere da endometriosi, adenomiosi o fibromi.',
            'Nel vaginismo i muscoli si stringono da soli quando qualcosa si avvicina. Lei non può controllarlo e non significa che non ti desideri.',
          ],
        },
        {
          title: 'Che cosa aiuta',
          text: [
            'Più tempo, più attenzione ai preliminari e un lubrificante a base d’acqua. Quelli a base d’olio possono rovinare i preservativi in lattice.',
            'Per il vaginismo ci sono terapie efficaci, con esercizi di rilassamento e il sostegno di uno specialista. Il partner può partecipare, se lei lo vuole.',
          ],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Fermati appena sente dolore, senza mostrare delusione. Continuare stringendo i denti peggiora il problema. Proponi altri modi di stare vicini.'],
        },
        {
          title: 'Quando sentire un medico',
          text: ['Se il dolore si ripete, se compaiono perdite insolite o sangue dopo il rapporto, se la secchezza dura da settimane.'],
        },
      ],
    },
    infezioni: {
      title: 'Infezioni comuni',
      lead: 'Candida, vaginosi e cistite sono frequenti e si curano. Nessuna delle tre indica scarsa igiene o tradimento.',
      sections: [
        {
          title: 'Candida',
          text: ['È un fungo. Dà prurito, bruciore e perdite bianche e dense, senza odore forte. Con la cura passa in una o due settimane. Il partner si cura solo se ha sintomi.'],
        },
        {
          title: 'Vaginosi batterica',
          text: ['Nasce da uno squilibrio dei batteri normali. Le perdite sono grigie e acquose, con un odore di pesce. La metà delle donne non nota sintomi. Servono antibiotici prescritti dal medico.'],
        },
        {
          title: 'Cistite',
          text: [
            'È un’infezione della vescica: bruciore quando urina e bisogno di andare spesso in bagno. Urinare poco dopo i rapporti aiuta a prevenirla.',
            'Febbre, dolore alla schiena, sangue nelle urine o una gravidanza richiedono un medico in giornata.',
          ],
        },
        {
          title: 'Infezioni sessualmente trasmissibili',
          text: ['Molte non danno sintomi. Un controllo per entrambi, prima di smettere di usare il preservativo, è una forma di rispetto.'],
        },
        {
          title: 'Che cosa evitare',
          text: ['Lavande interne e detergenti profumati alterano l’equilibrio naturale. Per l’esterno basta acqua o un sapone neutro.'],
        },
      ],
    },
    perdite: {
      title: 'Le perdite',
      lead: 'Sono un liquido che mantiene la vagina pulita e protetta. Averle è normale.',
      sections: [
        {
          title: 'Come cambiano nel ciclo',
          text: [
            'Di solito sono trasparenti o bianche, senza un odore sgradevole. Vicino all’ovulazione diventano più abbondanti, scivolose ed elastiche.',
            'Aumentano anche in gravidanza, con l’eccitazione e con alcuni contraccettivi.',
          ],
        },
        {
          title: 'Quando indicano un problema',
          text: ['Un cambiamento di colore, odore o consistenza, oppure prurito, bruciore e dolore. Perdite verdi, gialle o schiumose vanno viste da un medico, come quelle con sangue fuori dal ciclo.'],
        },
        {
          title: 'L’igiene',
          text: ['La vagina si pulisce da sola. Lavaggi interni e profumi aumentano il rischio di infezioni.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Niente smorfie e niente battute. Una macchia sugli slip fa parte di un corpo che funziona.'],
        },
      ],
    },
    scegliere: {
      title: 'Scegliere il prodotto',
      lead: 'Il prodotto migliore è quello con cui lei si trova bene. Può cambiare secondo il giorno e il flusso.',
      sections: [
        {
          title: 'Assorbenti',
          text: ['Semplici da usare e adatti alla notte. In acqua non funzionano.'],
        },
        {
          title: 'Tamponi',
          text: ['Comodi per sport e nuoto. Le misure indicano l’assorbenza, dalla più bassa alla più alta. Il limite è di 8 ore, anche di notte.'],
        },
        {
          title: 'Coppetta',
          text: ['Costa di più all’inizio e dura anni. Chiede un po’ di pratica e un bagno dove sciacquarla. Chi ha una spirale chiede prima al medico, perché la coppetta può spostarla.'],
        },
        {
          title: 'Slip mestruali',
          text: ['Lavabili e comodi per i giorni leggeri, la notte o come protezione in più.'],
        },
        {
          title: 'Se vai tu a comprarli',
          text: ['Fatti mandare la foto della confezione. In dubbio, prendi una misura media con le ali e una per la notte.'],
        },
        {
          title: 'Se si macchia qualcosa',
          text: ['Aiutala senza farne un caso. Le lenzuola si lavano.'],
        },
      ],
    },
    'shock-tossico': {
      title: 'La sindrome da shock tossico',
      lead: 'È rara e grave. La provocano tossine di alcuni batteri, e i tamponi lasciati troppo a lungo ne aumentano il rischio.',
      sections: [
        {
          title: 'I segni',
          text: ['Febbre alta improvvisa, vomito o diarrea, capogiri, svenimento, eruzione simile a una scottatura solare.'],
        },
        {
          title: 'Che cosa fare',
          text: ['Togliere subito il tampone o la coppetta e andare al pronto soccorso. Bisogna dire che lo stava usando.'],
        },
        {
          title: 'Come ridurre il rischio',
          text: [
            'Lavarsi le mani, scegliere l’assorbenza più bassa adatta, cambiare il tampone ogni 4-8 ore e usarne uno per volta.',
            'Alternare con gli assorbenti nei giorni leggeri. La coppetta si svuota entro 12 ore.',
          ],
        },
        {
          title: 'Se il tampone sembra perso',
          text: ['Non può andare lontano, perché il fondo della vagina è chiuso dal collo dell’utero. Se non riesce a toglierlo da sola, lo fa un medico in pochi minuti.'],
        },
      ],
    },
    sonno: {
      title: 'Sonno',
      lead: 'Nella settimana prima del flusso il sonno può essere più leggero. Alcune abitudini aiutano tutto il mese.',
      sections: [
        {
          title: 'Che cosa provare',
          text: ['Orari regolari, una stanza fresca e buia, niente schermi nell’ultima ora. Caffè e alcol lontano dalla sera.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Se dormite insieme, segui i suoi orari in quei giorni. Porta una coperta in più e lascia a lei la scelta della temperatura.'],
        },
        {
          title: 'Quando sentire un medico',
          text: ['Se dorme male da mesi o se la stanchezza le rende difficili le giornate.'],
        },
      ],
      evidence: [
        { claim: 'Orari regolari e buone abitudini migliorano l’insonnia', level: 'buone', text: 'Sono il primo passo consigliato dal servizio sanitario inglese, in qualunque momento del mese.' },
        { claim: 'Prima del ciclo si dorme peggio', level: 'limitate', text: 'Molte donne lo riferiscono nella settimana prima del flusso, soprattutto con la sindrome premestruale.' },
        { claim: 'Dormire circa 8 ore allevia i disturbi premestruali', level: 'limitate', text: 'È un consiglio dei servizi sanitari. Le fonti consultate non misurano l’effetto.' },
      ],
    },
    alimentazione: {
      title: 'Alimentazione',
      lead: 'Nessun cibo cura il ciclo. Pasti regolari e abbastanza ferro sono i punti più utili.',
      sections: [
        {
          title: 'Che cosa provare',
          text: [
            'Pasti piccoli ogni due o tre ore nei giorni prima del flusso. Meno sale, alcol e caffeina se nota che la disturbano.',
            'Legumi, carne, pesce e verdure a foglia per il ferro. La vitamina C ne aiuta l’assorbimento, tè e caffè durante il pasto lo riducono.',
          ],
        },
        {
          title: 'Integratori',
          text: ['Il ferro in compresse si prende solo dopo un esame e su indicazione del medico. Anche le vitamine possono dare effetti indesiderati o interagire con i farmaci.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Cucina, o ordina qualcosa che le piace. Lascia fuori calorie, diete e giudizi.'],
        },
      ],
      evidence: [
        { claim: 'Un flusso abbondante può far mancare il ferro', level: 'buone', text: 'È una causa riconosciuta di anemia. Un esame del sangue lo mostra.' },
        { claim: 'Prima del ciclo si mangia di più', level: 'limitate', text: 'In media circa 168 calorie al giorno, secondo una revisione di 15 gruppi di dati. Gli studi misurano in modi diversi.' },
        { claim: 'Il calcio riduce i disturbi premestruali', level: 'limitate', text: 'Alcuni studi trovano un beneficio. Prima di un integratore conviene chiedere al medico.' },
        { claim: 'Magnesio, vitamina B6 e omega 3 funzionano', level: 'limitate', text: 'I risultati sono contrastanti.' },
        { claim: 'Vitamina E e olio di enotera calmano il seno dolente', level: 'limitate', text: 'Secondo il servizio sanitario inglese ci sono poche prove a favore.' },
      ],
    },
    movimento: {
      title: 'Movimento',
      lead: 'Muoversi durante il ciclo è sicuro e può alleviare il dolore. Decide lei quanto.',
      sections: [
        {
          title: 'Che cosa provare',
          text: ['Una camminata, nuoto, bicicletta, yoga o stretching. Nei giorni pesanti bastano dieci minuti, o niente.'],
        },
        {
          title: 'Che cosa puoi fare tu',
          text: ['Proponi una passeggiata insieme e accetta un no. Evita di presentarla come una cura: «Ti farebbe bene» suona come un rimprovero.'],
        },
        {
          title: 'Quando è troppo',
          text: ['Allenamenti molto intensi, con poco cibo, possono far saltare il ciclo. In quel caso serve un medico.'],
        },
      ],
      evidence: [
        { claim: 'L’esercizio regolare riduce i crampi', level: 'limitate', text: 'Una revisione Cochrane di 12 studi trova un effetto grande con 45-60 minuti, tre volte a settimana. La qualità delle prove è bassa.' },
        { claim: 'L’esercizio aiuta l’umore prima del ciclo', level: 'limitate', text: 'I servizi sanitari lo consigliano per la sindrome premestruale. Le fonti consultate non misurano l’effetto.' },
        { claim: 'Lo sport durante la mestruazione fa male', level: 'assenti', text: 'Il servizio sanitario inglese consiglia il movimento leggero proprio nei giorni dei crampi.' },
      ],
    },
    'mito-o-fatto': {
      title: 'Mito o fatto',
      lead: 'Alcune convinzioni sul ciclo resistono da generazioni. Ecco che cosa dicono gli studi.',
      sections: [],
      myths: [
        { claim: 'Le donne che vivono insieme sincronizzano il ciclo', verdict: 'mito', text: 'Uno studio ha seguito 186 studentesse nei dormitori per oltre un anno senza trovare sincronia. Cicli di durata diversa a volte coincidono per caso.' },
        { claim: 'L’ovulazione avviene il quattordicesimo giorno', verdict: 'mito', text: 'In oltre 612.000 cicli la media era intorno al giorno 17, con grandi differenze tra una donna e l’altra.' },
        { claim: 'Durante la mestruazione non si può restare incinta', verdict: 'mito', text: 'È meno probabile, e resta possibile: gli spermatozoi vivono fino a 7 giorni.' },
        { claim: 'Un tampone può perdersi nel corpo', verdict: 'mito', text: 'Il collo dell’utero chiude il passaggio. Può risalire e diventare scomodo da togliere.' },
        { claim: 'Con il tampone non si può fare pipì', verdict: 'mito', text: 'L’urina esce dall’uretra, un’apertura diversa. Basta spostare il filo.' },
        { claim: 'Il tampone toglie la verginità', verdict: 'mito', text: 'L’imene è una membrana elastica che di solito ha già un’apertura. La verginità è un’idea culturale e nessun esame può misurarla.' },
        { claim: 'Con la mestruazione si perde moltissimo sangue', verdict: 'mito', text: 'Da 20 a 90 millilitri in tutto, cioè da uno a cinque cucchiai.' },
        { claim: 'La luna regola il ciclo', verdict: 'mito', text: 'Studi su centinaia di donne non trovano un legame con le fasi lunari. Qualche ricerca piccola segnala coincidenze temporanee in alcune.' },
        { claim: 'In quei giorni bisogna stare a riposo', verdict: 'mito', text: 'Il movimento leggero è sicuro e può ridurre i crampi. Se preferisce il divano, va bene il divano.' },
        { claim: 'Un dolore molto forte è normale', verdict: 'mito', text: 'I crampi lievi sono comuni. Un dolore che ferma le giornate merita una visita, anche per escludere l’endometriosi.' },
        { claim: 'La pillola rende sterili', verdict: 'mito', text: 'L’Organizzazione mondiale della sanità lo esclude per tutti i contraccettivi moderni. Dopo l’iniezione la fertilità può tardare fino a un anno.' },
        { claim: 'Prima del ciclo tutte le donne sono di cattivo umore', verdict: 'inParte', text: 'Molte notano dei cambiamenti. In una revisione di 47 studi solo il 14,9% legava l’umore negativo ai soli giorni premestruali.' },
        { claim: 'Lo stress può ritardare il ciclo', verdict: 'fatto', text: 'È una delle cause riconosciute di cicli irregolari o saltati, insieme ai cambi di peso.' },
        { claim: 'Il sangue mestruale può essere marrone', verdict: 'fatto', text: 'Succede quando il flusso è lento, di solito all’inizio e alla fine.' },
        { claim: 'Il calore allevia i crampi', verdict: 'fatto', text: 'Diverse revisioni di studi vanno in questa direzione. Una borsa dell’acqua calda è un aiuto semplice e a basso rischio.' },
        { claim: 'La coppetta può restare fino a 12 ore', verdict: 'fatto', text: 'È il limite indicato. Poi si svuota e si sciacqua. Per il tampone il limite è di 8 ore.' },
      ],
    },
    glossario: {
      title: 'Glossario',
      lead: 'Le parole più usate negli articoli, in ordine alfabetico.',
      sections: [],
      terms: [
        { term: 'Amenorrea', text: 'Assenza di mestruazioni.' },
        { term: 'Anemia', text: 'Pochi globuli rossi o poca emoglobina nel sangue. Dà stanchezza e pallore, e può dipendere da un flusso abbondante.' },
        { term: 'Cervice', text: 'Il collo dell’utero, la parte bassa che si apre nella vagina.' },
        { term: 'Corpo luteo', text: 'Ciò che resta del follicolo dopo l’ovulazione. Produce progesterone per circa due settimane.' },
        { term: 'Dismenorrea', text: 'Il nome medico del dolore mestruale.' },
        { term: 'Endometrio', text: 'Il rivestimento interno dell’utero. Cresce durante il ciclo ed esce con la mestruazione.' },
        { term: 'Estrogeni', text: 'Ormoni che fanno crescere l’endometrio. Raggiungono il massimo poco prima dell’ovulazione.' },
        { term: 'Fase follicolare', text: 'La prima parte del ciclo, dal flusso all’ovulazione. Ha durata variabile.' },
        { term: 'Fase luteale', text: 'La seconda parte del ciclo, dall’ovulazione al flusso successivo. Dura in media 12 giorni.' },
        { term: 'Follicolo', text: 'La piccola sacca dell’ovaio in cui matura un ovulo.' },
        { term: 'FSH', text: 'Ormone che stimola i follicoli a crescere.' },
        { term: 'LH', text: 'Ormone che sale di colpo e fa partire l’ovulazione entro un giorno o due. È quello che cercano i test di ovulazione.' },
        { term: 'Menarca', text: 'La prima mestruazione.' },
        { term: 'Menopausa', text: 'Si considera raggiunta dopo 12 mesi senza mestruazioni.' },
        { term: 'Menorragia', text: 'Flusso molto abbondante o prolungato.' },
        { term: 'Ovulazione', text: 'Il momento in cui l’ovaio rilascia un ovulo.' },
        { term: 'Perimenopausa', text: 'Gli anni prima della menopausa, con cicli spesso irregolari.' },
        { term: 'Progesterone', text: 'Ormone della seconda metà del ciclo. Prepara l’utero a una gravidanza e cala prima del flusso.' },
        { term: 'Prostaglandine', text: 'Sostanze che fanno contrarre l’utero. In quantità alta rendono i crampi più dolorosi.' },
        { term: 'Sanguinamento da sospensione', text: 'Il sangue che arriva nella pausa della pillola, per il calo degli ormoni.' },
        { term: 'Spirale', text: 'Piccolo dispositivo messo nell’utero, al rame oppure con un ormone, che impedisce la gravidanza per anni.' },
        { term: 'Spotting', text: 'Piccole perdite di sangue fuori dalla mestruazione. Se si ripetono, vanno dette al medico.' },
        { term: 'Vulva', text: 'La parte esterna dei genitali. La vagina è il canale interno.' },
      ],
    },
  },
};
