import type { QuizQuestion } from '../domain/quiz';

/** Testo di una domanda. La prima opzione è quella giusta: sullo schermo l'ordine cambia (vedi `optionOrder`). */
export interface QuizText {
  q: string;
  options: readonly [string, string, string];
  why: string;
}

/** Le domande, uguali in ogni lingua: chi ne aggiunge una controlla che la risposta sia nell'articolo. Gli id non si riusano. */
export const QUIZ = [
  { id: 'q01', article: 'mestruazione' },
  { id: 'q02', article: 'mestruazione' },
  { id: 'q03', article: 'mestruazione' },
  { id: 'q04', article: 'mestruazione' },
  { id: 'q05', article: 'durata' },
  { id: 'q06', article: 'durata' },
  { id: 'q07', article: 'durata' },
  { id: 'q08', article: 'durata' },
  { id: 'q09', article: 'cambio' },
  { id: 'q10', article: 'cambio' },
  { id: 'q11', article: 'cambio' },
  { id: 'q12', article: 'cambio' },
  { id: 'q13', article: 'perche-male' },
  { id: 'q14', article: 'perche-male' },
  { id: 'q15', article: 'perche-male' },
  { id: 'q16', article: 'perche-male' },
  { id: 'q17', article: 'normale' },
  { id: 'q18', article: 'normale' },
  { id: 'q19', article: 'normale' },
  { id: 'q20', article: 'normale' },
  { id: 'q21', article: 'pillola' },
  { id: 'q22', article: 'pillola' },
  { id: 'q23', article: 'pillola' },
  { id: 'q24', article: 'pillola' },
  { id: 'q25', article: 'incinta' },
  { id: 'q26', article: 'incinta' },
  { id: 'q27', article: 'incinta' },
  { id: 'q28', article: 'non-dire' },
  { id: 'q29', article: 'non-dire' },
  { id: 'q30', article: 'dismenorrea' },
  { id: 'q31', article: 'dismenorrea' },
  { id: 'q32', article: 'dismenorrea' },
  { id: 'q33', article: 'endometriosi' },
  { id: 'q34', article: 'endometriosi' },
  { id: 'q35', article: 'adenomiosi' },
  { id: 'q36', article: 'fibromi' },
  { id: 'q37', article: 'ovaio-policistico' },
  { id: 'q38', article: 'sindrome-premestruale' },
  { id: 'q39', article: 'sindrome-premestruale' },
  { id: 'q40', article: 'disturbo-disforico' },
  { id: 'q41', article: 'parlarne' },
  { id: 'q42', article: 'parlarne' },
  { id: 'q43', article: 'finestra-fertile' },
  { id: 'q44', article: 'finestra-fertile' },
  { id: 'q45', article: 'finestra-fertile' },
  { id: 'q46', article: 'gravidanza' },
  { id: 'q47', article: 'gravidanza' },
  { id: 'q48', article: 'metodi' },
  { id: 'q49', article: 'metodi' },
  { id: 'q50', article: 'metodi' },
  { id: 'q51', article: 'effetti' },
  { id: 'q52', article: 'effetti' },
  { id: 'q53', article: 'emergenza' },
  { id: 'q54', article: 'durante-la-mestruazione' },
  { id: 'q55', article: 'rapporti-dolorosi' },
  { id: 'q56', article: 'infezioni' },
  { id: 'q57', article: 'perdite' },
  { id: 'q58', article: 'scegliere' },
  { id: 'q59', article: 'shock-tossico' },
  { id: 'q60', article: 'alimentazione' },
  { id: 'q61', article: 'alimentazione' },
  { id: 'q62', article: 'movimento' },
  { id: 'q63', article: 'mito-o-fatto' },
  { id: 'q64', article: 'mito-o-fatto' },
  { id: 'q65', article: 'desiderio' },
  { id: 'q66', article: 'sonno' },
] as const satisfies readonly QuizQuestion[];

export type QuizId = (typeof QUIZ)[number]['id'];

export const quizIt: Record<QuizId, QuizText> = {
  q01: {
    q: 'Che cosa esce dal corpo durante la mestruazione?',
    options: ['Il rivestimento dell’utero, con del sangue', 'Un ovulo non fecondato, con del sangue', 'Sangue in eccesso prodotto dal corpo'],
    why: 'Il rivestimento dell’utero cresce per accogliere una gravidanza. Se non serve, si stacca ed esce.',
  },
  q02: {
    q: 'Che cosa fa iniziare il flusso?',
    options: ['Il calo di estrogeni e progesterone', 'L’aumento degli estrogeni', 'Il rilascio dell’ovulo'],
    why: 'Senza una gravidanza i due ormoni calano e il rivestimento dell’utero si stacca.',
  },
  q03: {
    q: 'Qual è il giorno 1 del ciclo?',
    options: ['Il primo giorno di flusso', 'Il giorno dopo la fine del flusso', 'Il giorno dell’ovulazione'],
    why: 'Il ciclo si conta dal primo giorno di flusso al giorno prima del flusso successivo.',
  },
  q04: {
    q: 'A che età arriva in media la prima mestruazione?',
    options: ['Verso i 12 anni', 'Verso i 9 anni', 'Verso i 16 anni'],
    why: 'La media è intorno ai 12 anni, con un intervallo ampio tra gli 8 e i 15.',
  },
  q05: {
    q: 'Quanto dura di solito il flusso?',
    options: ['Da 2 a 7 giorni', 'Da 1 a 2 giorni', 'Da 8 a 12 giorni'],
    why: 'La durata più comune è intorno ai 5 giorni.',
  },
  q06: {
    q: 'Quanto sangue si perde in tutta la mestruazione?',
    options: ['Da uno a cinque cucchiai', 'Circa mezzo litro', 'Circa un litro'],
    why: 'Sono fra 20 e 90 millilitri, anche se la sensazione è spesso di perderne di più.',
  },
  q07: {
    q: 'Quali giorni del flusso sono di solito i più intensi?',
    options: ['I primi due', 'Gli ultimi due', 'Sono tutti uguali'],
    why: 'L’intensità cala dopo i primi due giorni.',
  },
  q08: {
    q: 'Quale di questi è un segno di flusso troppo abbondante?',
    options: ['Deve cambiarsi ogni una o due ore', 'Il flusso dura cinque giorni', 'Il sangue è marrone alla fine'],
    why: 'Se deve cambiare assorbente o tampone così spesso, è utile parlarne con un medico.',
  },
  q09: {
    q: 'Quante ore può restare al massimo un tampone?',
    options: ['8 ore', '12 ore', '24 ore'],
    why: 'Si cambia ogni 4-8 ore, per ridurre il rischio di shock tossico.',
  },
  q10: {
    q: 'Con un tampone inserito si può fare pipì?',
    options: ['Sì, l’urina esce da un’altra apertura', 'No, bisogna toglierlo prima', 'Solo con i tamponi piccoli'],
    why: 'L’urina esce dall’uretra. Il tampone è in vagina.',
  },
  q11: {
    q: 'Ogni quante ore va svuotata almeno la coppetta?',
    options: ['Ogni 12 ore', 'Ogni 2 ore', 'Ogni 48 ore'],
    why: 'Il limite è di 12 ore. Poi si sciacqua e si inserisce di nuovo.',
  },
  q12: {
    q: 'Come si sceglie l’assorbenza di un tampone?',
    options: ['La più bassa adatta al flusso', 'La più alta, per stare tranquilla', 'È uguale per tutte'],
    why: 'Un’assorbenza più bassa riduce il rischio di shock tossico.',
  },
  q13: {
    q: 'Che cosa provoca i crampi mestruali?',
    options: ['L’utero che si contrae', 'Lo stomaco vuoto', 'Il sangue che si coagula'],
    why: 'L’utero è un muscolo e si contrae per spingere fuori il suo rivestimento.',
  },
  q14: {
    q: 'Quali sostanze rendono più forti le contrazioni dell’utero?',
    options: ['Le prostaglandine', 'Le vitamine', 'Le endorfine'],
    why: 'Chi ne produce di più sente crampi più forti.',
  },
  q15: {
    q: 'Dove può estendersi il dolore dei crampi?',
    options: ['Alla schiena e alle cosce', 'Solo alle braccia', 'Resta sempre in un punto'],
    why: 'Parte dal basso ventre e può raggiungere schiena e cosce.',
  },
  q16: {
    q: 'Quante donne hanno qualche dolore durante il ciclo?',
    options: ['Più della metà', 'Circa una su venti', 'Quasi nessuna'],
    why: 'Per molte è lieve. Per altre interferisce con la vita quotidiana.',
  },
  q17: {
    q: 'Quale durata del ciclo è comune in un’adulta?',
    options: ['Da 21 a 35 giorni', 'Da 14 a 20 giorni', 'Solo 28 giorni esatti'],
    why: 'Qualche giorno di differenza da un mese all’altro è normale.',
  },
  q18: {
    q: 'Dopo quante mestruazioni saltate di fila serve un medico?',
    options: ['Tre', 'Dieci', 'Una sola, in ogni caso'],
    why: 'Le cause sono molte, dallo stress alla tiroide, e una visita le distingue.',
  },
  q19: {
    q: 'Nota del sangue tra una mestruazione e l’altra. Che cosa conviene fare?',
    options: ['Parlarne con un medico', 'Aspettare qualche anno', 'Bere più acqua'],
    why: 'Va controllato in ogni caso, anche dopo un rapporto.',
  },
  q20: {
    q: 'Quale situazione richiede aiuto subito?',
    options: ['Dolore forte alla pancia con il ciclo in ritardo', 'Un ciclo di 30 giorni', 'Crampi leggeri il primo giorno'],
    why: 'Può essere una gravidanza fuori dall’utero.',
  },
  q21: {
    q: 'Che cosa fa la pillola combinata?',
    options: ['Blocca l’ovulazione', 'Aumenta l’ovulazione', 'Sposta l’ovulazione al giorno 14'],
    why: 'Senza ovulazione le fasi naturali del ciclo non ci sono.',
  },
  q22: {
    q: 'Da che cosa dipende il sangue nella pausa della pillola?',
    options: ['Dal calo degli ormoni delle compresse', 'Dall’ovulazione appena avvenuta', 'Da una dimenticanza'],
    why: 'Somiglia a una mestruazione ed è spesso più leggero.',
  },
  q23: {
    q: 'La pillola protegge dalle infezioni sessualmente trasmissibili?',
    options: ['No', 'Sì, da tutte', 'Solo dopo sette giorni'],
    why: 'Tra i metodi contraccettivi le previene solo il preservativo.',
  },
  q24: {
    q: 'Vomita un’ora dopo aver preso la pillola. Che cosa può succedere?',
    options: ['La pillola può non fare effetto', 'Niente, l’assorbimento è immediato', 'L’effetto raddoppia il giorno dopo'],
    why: 'Entro 3 ore dalla compressa l’assorbimento può essere incompleto. Il foglietto illustrativo spiega che cosa fare.',
  },
  q25: {
    q: 'Per quanto tempo gli spermatozoi possono sopravvivere nel corpo?',
    options: ['Fino a 7 giorni', 'Al massimo un’ora', 'Fino a un mese'],
    why: 'Per questo conta anche un rapporto avvenuto prima dell’ovulazione.',
  },
  q26: {
    q: 'È possibile una gravidanza dopo un rapporto durante la mestruazione?',
    options: ['Sì, anche se è meno probabile', 'No, è impossibile', 'Solo con un ciclo molto lungo'],
    why: 'Con un ciclo corto l’ovulazione può arrivare poco dopo la fine del flusso.',
  },
  q27: {
    q: 'Quanto vive l’ovulo dopo l’ovulazione?',
    options: ['Al massimo 24 ore', 'Una settimana', 'Fino al flusso successivo'],
    why: 'La finestra fertile dura di più perché gli spermatozoi sopravvivono più a lungo.',
  },
  q28: {
    q: 'È arrabbiata per una cosa che hai fatto. Qual è la risposta migliore?',
    options: ['Rispondere a quello che sta dicendo', 'Chiederle se sta per arrivarle il ciclo', 'Aspettare la fase successiva'],
    why: 'Il motivo resta valido in qualunque giorno del mese.',
  },
  q29: {
    q: 'Ha dolore. Quale frase aiuta di più?',
    options: ['«Quanto è forte oggi?»', '«Tutte le donne ce l’hanno»', '«Passerà, non ci pensare»'],
    why: 'Il dolore cambia molto da persona a persona. Una domanda le dà spazio.',
  },
  q30: {
    q: 'Che cos’è la dismenorrea?',
    options: ['Il dolore mestruale', 'L’assenza di mestruazioni', 'Un flusso molto breve'],
    why: 'È il nome medico dei crampi. Se limita la vita quotidiana merita una visita.',
  },
  q31: {
    q: 'Quando sono di solito più forti i crampi comuni?',
    options: ['Dopo circa 24 ore dal loro inizio', 'Una settimana dopo il flusso', 'A metà ciclo'],
    why: 'Poi si attenuano e passano in due o tre giorni.',
  },
  q32: {
    q: 'Un dolore mestruale peggiora con gli anni. Che cosa conviene fare?',
    options: ['Parlarne con un medico', 'Considerarlo normale', 'Restare a riposo'],
    why: 'Può dipendere da endometriosi, adenomiosi o fibromi.',
  },
  q33: {
    q: 'Quante donne hanno l’endometriosi?',
    options: ['Circa una su dieci', 'Circa una su mille', 'Circa una su due'],
    why: 'È una malattia comune, anche se se ne parla poco.',
  },
  q34: {
    q: 'Quanto tempo passa in media prima della diagnosi di endometriosi?',
    options: ['Da 4 a 12 anni', 'Qualche settimana', 'Circa sei mesi'],
    why: 'Spesso il dolore viene scambiato per normale.',
  },
  q35: {
    q: 'Dove cresce il tessuto nell’adenomiosi?',
    options: ['Nella parete dell’utero', 'Nei polmoni', 'Nelle ovaie'],
    why: 'Nell’endometriosi invece cresce fuori dall’utero.',
  },
  q36: {
    q: 'Che cosa sono i fibromi?',
    options: ['Crescite benigne dell’utero', 'Infezioni della vescica', 'Cisti della pelle'],
    why: 'Molte donne li hanno senza sintomi e senza bisogno di cure.',
  },
  q37: {
    q: 'Quale di questi è un segno dell’ovaio policistico?',
    options: ['Cicli irregolari', 'Cicli sempre di 28 giorni', 'Un flusso di 5 giorni'],
    why: 'Possono aggiungersi acne e peli su viso o corpo.',
  },
  q38: {
    q: 'Quando finiscono di solito i sintomi premestruali?',
    options: ['Entro pochi giorni dall’inizio del flusso', 'Con l’ovulazione', 'Mai, durano tutto il mese'],
    why: 'Se restano per tutto il mese, la causa può essere un’altra.',
  },
  q39: {
    q: 'Che cosa aiuta il medico a riconoscere la sindrome premestruale?',
    options: ['Un diario di almeno due cicli', 'Un’ecografia', 'Una dieta di due settimane'],
    why: 'Le date dei sintomi mostrano se seguono il ciclo.',
  },
  q40: {
    q: 'Che cos’è il disturbo disforico premestruale?',
    options: ['Una forma grave di sindrome premestruale', 'Un altro nome del ciclo irregolare', 'Un tratto del carattere'],
    why: 'Riguarda fino al 5% delle donne in età fertile e si può curare.',
  },
  q41: {
    q: 'Qual è un buon momento per parlare del ciclo con lei?',
    options: ['Un giorno tranquillo, lontano dalle discussioni', 'Durante un litigio', 'Il primo giorno di dolore forte'],
    why: 'Con calma è più facile dire che cosa serve.',
  },
  q42: {
    q: 'Ti racconta un dolore. Che cosa conviene chiedere prima di proporre rimedi?',
    options: ['Se cerca una soluzione o solo ascolto', 'Se ha contato bene i giorni', 'Se ne ha parlato con le amiche'],
    why: 'A volte basta sentirsi ascoltata.',
  },
  q43: {
    q: 'In quali giorni una gravidanza è più probabile?',
    options: ['Nei tre giorni prima dell’ovulazione e nel giorno stesso', 'Nella settimana dopo l’ovulazione', 'Nel giorno prima del flusso'],
    why: 'Dopo l’ovulazione l’ovulo vive al massimo 24 ore.',
  },
  q44: {
    q: 'Quanti cicli durano esattamente 28 giorni?',
    options: ['Circa il 13%', 'Circa il 90%', 'Circa la metà'],
    why: 'È il risultato di uno studio su oltre 612.000 cicli.',
  },
  q45: {
    q: 'Come cambiano le perdite vicino all’ovulazione?',
    options: ['Diventano chiare ed elastiche', 'Spariscono', 'Diventano verdi'],
    why: 'È un segno utile, che però non indica il giorno esatto.',
  },
  q46: {
    q: 'Da quando un test di gravidanza è affidabile?',
    options: ['Dal primo giorno di ritardo', 'Dal giorno dopo il rapporto', 'Solo dopo due mesi'],
    why: 'Se il risultato è negativo e il ciclo non arriva, si ripete dopo qualche giorno.',
  },
  q47: {
    q: 'Quale risultato del test è quasi sempre corretto?',
    options: ['Quello positivo', 'Quello negativo', 'Nessuno dei due'],
    why: 'Un risultato negativo ottenuto troppo presto può essere sbagliato.',
  },
  q48: {
    q: 'Quale metodo protegge anche dalle infezioni sessualmente trasmissibili?',
    options: ['Il preservativo', 'La pillola', 'La spirale'],
    why: 'Si può usare insieme a un altro metodo.',
  },
  q49: {
    q: 'Quali metodi sono i più affidabili nell’uso reale?',
    options: ['Impianto e spirale', 'Preservativo e coito interrotto', 'Metodi naturali'],
    why: 'Non dipendono dalla memoria e superano il 99%.',
  },
  q50: {
    q: 'Un metodo ha un’efficacia del 91%. Che cosa significa?',
    options: ['In un anno restano incinte circa 9 donne su 100', 'Fallisce 9 giorni al mese', 'Funziona per 91 giorni'],
    why: 'Il numero descrive l’uso reale nell’arco di un anno.',
  },
  q51: {
    q: 'Che cosa può succedere al flusso con la spirale al rame?',
    options: ['Può diventare più abbondante', 'Sparisce subito', 'Dura un giorno solo'],
    why: 'Capita soprattutto nei primi mesi. La spirale al rame non contiene ormoni.',
  },
  q52: {
    q: 'Che cosa succede spesso al flusso con la spirale ormonale?',
    options: ['Diventa più leggero', 'Raddoppia', 'Arriva ogni settimana'],
    why: 'Per questo si usa anche per curare le mestruazioni abbondanti.',
  },
  q53: {
    q: 'Che cosa rende più efficace la pillola d’emergenza?',
    options: ['Prenderla il prima possibile', 'Prenderla a stomaco pieno', 'Prenderla di sera'],
    why: 'Secondo il tipo si può prendere entro 72 o 120 ore.',
  },
  q54: {
    q: 'Che cosa va fatto prima di un rapporto durante la mestruazione?',
    options: ['Togliere il tampone', 'Aspettare la fine del flusso, è obbligatorio', 'Smettere di usare il preservativo'],
    why: 'Un tampone dimenticato può essere spinto in fondo. Il preservativo resta utile.',
  },
  q55: {
    q: 'Durante un rapporto lei sente dolore. Che cosa fai?',
    options: ['Ti fermi e le chiedi come sta', 'Continui più in fretta', 'Fai finta di niente'],
    why: 'Continuare peggiora il problema. Se si ripete, serve un medico.',
  },
  q56: {
    q: 'La candida indica che lei è poco pulita?',
    options: ['No, è un fungo comune', 'Sì, sempre', 'Solo in estate'],
    why: 'È frequente, si cura in una o due settimane e non dipende dall’igiene.',
  },
  q57: {
    q: 'Come si pulisce la vagina?',
    options: ['Si pulisce da sola', 'Con lavande interne', 'Con saponi profumati'],
    why: 'Lavaggi interni e profumi alterano il suo equilibrio.',
  },
  q58: {
    q: 'Devi comprarle gli assorbenti e non sai quali. Che cosa fai?',
    options: ['Le chiedi una foto della confezione', 'Prendi i più costosi', 'Torni a casa senza'],
    why: 'Misura e tipo cambiano secondo il flusso e le abitudini.',
  },
  q59: {
    q: 'Febbre alta improvvisa mentre usa un tampone. Che cosa si fa?',
    options: ['Si toglie il tampone e si va al pronto soccorso', 'Si cambia tampone', 'Si aspetta la fine del ciclo'],
    why: 'Può essere una sindrome da shock tossico, rara e grave.',
  },
  q60: {
    q: 'Quale sostanza può mancare a chi ha un flusso abbondante?',
    options: ['Il ferro', 'Lo zucchero', 'Il sale'],
    why: 'La mancanza di ferro può portare ad anemia. La mostra un esame del sangue.',
  },
  q61: {
    q: 'Che cosa si sa dell’appetito prima del ciclo?',
    options: ['In media aumenta un po’', 'Sparisce del tutto', 'Raddoppia in tutte'],
    why: 'Una revisione indica circa 168 calorie in più al giorno, con studi non tutti concordi.',
  },
  q62: {
    q: 'Lo sport durante la mestruazione fa male?',
    options: ['No, e può ridurre i crampi', 'Sì, sempre', 'Sì, dopo i 30 anni'],
    why: 'Decide lei quanto, secondo come si sente.',
  },
  q63: {
    q: 'Le donne che vivono insieme sincronizzano il ciclo?',
    options: ['No, gli studi non lo confermano', 'Sì, entro tre mesi', 'Solo tra sorelle'],
    why: 'Cicli di durata diversa a volte coincidono per caso.',
  },
  q64: {
    q: 'La luna regola il ciclo mestruale?',
    options: ['Gli studi su centinaia di donne non lo confermano', 'Sì, con la luna piena', 'Sì, solo in inverno'],
    why: 'Qualche ricerca piccola segnala coincidenze temporanee, solo in alcune donne.',
  },
  q65: {
    q: 'Quando il desiderio è in media un po’ più alto?',
    options: ['Intorno all’ovulazione', 'Il giorno prima del flusso', 'Nella fase luteale'],
    why: 'È un effetto medio. Che cosa vuole lei lo sai solo chiedendo.',
  },
  q66: {
    q: 'Quando il sonno è spesso più leggero?',
    options: ['Nella settimana prima del flusso', 'Subito dopo il flusso', 'A metà del flusso'],
    why: 'Orari regolari e una stanza fresca aiutano.',
  },
};
