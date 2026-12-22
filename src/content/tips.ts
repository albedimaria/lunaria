import type { Band, NoteField, Phase, Tip } from '../domain/types';

/**
 * Raccolta dei consigli del giorno in italiano (le altre lingue sono in tips.en.ts e tips.es.ts), per fascia del termometro:
 * 0 coccole, 1 tenerezza, 2 equilibrio, 3 calore, 4 piccante.
 * `phases` limita un consiglio alle fasi in cui ha senso.
 * `note` è la variante che usa una nota su di lei, se c'è: `{nota}` prende il suo testo.
 */
interface Entry {
  text: string;
  phases?: Phase[];
  note?: [NoteField, string];
}

const raw: Record<Band, (string | [string, Phase[]] | Entry)[]> = {
  0: [
    ['Prepara la borsa dell’acqua calda prima che te la chieda.', ['mestruale']],
    'Stasera cucina tu, qualcosa di caldo e semplice.',
    { text: 'Compra il suo cioccolato preferito tornando a casa.', note: ['food', 'Tornando a casa passa a prendere una cosa che le piace: {nota}.'] },
    'Proponi un film scelto da lei, sul divano, con una coperta.',
    'Fatti carico della spesa di questa settimana.',
    'Massaggiale i piedi mentre guardate la televisione.',
    'Lasciale l’ultima parola sulle piccole cose.',
    ['Prepara una tisana allo zenzero e portagliela.', ['mestruale']],
    'Se è stanca, rimanda la serata fuori senza discutere.',
    ['Rispondi con calma anche se il tono è brusco.', ['premestruale']],
    'Libera la sua sera da una faccenda di casa.',
    'Scaldale il pigiama sul termosifone prima di andare a letto.',
    { text: 'Ordina dal suo ristorante preferito e apparecchia tu.', note: ['food', 'Stasera ordina la sua cena preferita: {nota}.'] },
    'Accarezzale i capelli finché non si addormenta.',
    ['Chiedile se le serve qualcosa dalla farmacia.', ['mestruale']],
    ['Rimanda alla settimana prossima le discussioni che possono aspettare.', ['premestruale']],
    'Un abbraccio lungo appena entra in casa.',
  ],
  1: [
    'Scrivile a metà mattina per chiederle come va.',
    'Proponi una passeggiata dopo cena.',
    'Preparale la colazione e portagliela a letto.',
    'Lasciale un biglietto nella borsa.',
    'Chiedile della giornata e ascolta senza dare consigli.',
    { text: 'Riguardate insieme le foto di un viaggio.', note: ['cheer', 'Stasera proponile una cosa che la tira su: {nota}.'] },
    'Prendila per mano mentre camminate.',
    { text: 'Comprale un mazzo di fiori di stagione.', note: ['flowers', 'Tornando a casa portale dei fiori: {nota}.'] },
    'Organizza una cena con gli amici che preferisce.',
    'Ricordale una cosa che ha fatto bene questa settimana.',
    'Cucinate insieme una ricetta nuova.',
    'Un bacio sulla fronte quando esci di casa.',
    'Proponi un caffè in centro nel fine settimana.',
    'Metti la canzone dei vostri primi mesi insieme.',
    'Fatti trovare con la casa in ordine al suo rientro.',
    'Chiedile cosa le andrebbe di fare sabato e organizza tu.',
    'Leggi accanto a lei, con la testa sulla sua spalla.',
  ],
  2: [
    'Prenota un tavolo nel locale nuovo di cui ti ha parlato.',
    'Proponi una gita fuori porta per domenica.',
    'Guardate una serie con le gambe intrecciate sul divano.',
    'Scegli tu il vino per cena.',
    'Falle un complimento preciso sul suo lavoro.',
    'Proponi un aperitivo dopo il lavoro.',
    'Iscrivetevi insieme a un corso di ballo o di cucina.',
    'Portala a vedere una mostra.',
    'Ballate in cucina mentre cuoce la pasta.',
    'Fate una partita a carte con una posta in gioco decisa insieme.',
    'Pianificate insieme il prossimo viaggio.',
    'Un bacio lungo in ascensore.',
    'Massaggiale la schiena dopo la doccia.',
    'Proponi il cinema all’ultimo spettacolo.',
    'In macchina lascia a lei la musica e canta con lei.',
    'Preparate la cena a quattro mani, con un bicchiere di vino.',
    'Raccontale cosa ti è piaciuto di lei oggi.',
  ],
  3: [
    'Stasera nessuna fretta di dormire.',
    'Un complimento a voce bassa, quando non se lo aspetta.',
    'Accendi qualche luce calda e spegni il lampadario.',
    'Proponi una doccia insieme.',
    'Mandale un messaggio allusivo a metà pomeriggio.',
    'Baciala sul collo mentre cucina.',
    'Indossa la camicia che le piace.',
    'Stasera telefoni spenti dopo cena.',
    'Un massaggio con l’olio, senza fretta.',
    'Ballate un lento in salotto, a luci basse.',
    'Sussurrale cosa ti piace di lei.',
    'Prepara un bagno caldo per due.',
    'Invitala fuori come al primo appuntamento.',
    'Lascia un bacio sulla sua spalla mentre si prepara.',
    'Proponi un film sotto la stessa coperta e lascia che resti a metà.',
    'Dille che è bellissima guardandola negli occhi.',
    'Stasera vino, musica e la porta della camera chiusa.',
  ],
  4: [
    'Prenota fuori per stasera. Il posto sceglilo tu.',
    'Oggi l’iniziativa tocca a te.',
    'Tieni libera la serata.',
    'Stasera la cena può aspettare.',
    'Mandale un messaggio che la faccia arrossire in ufficio.',
    'Sorprendila con un regalo da scartare in camera.',
    'Stasera prendi tu il comando.',
    'Prenota un fine settimana in una città vicina, con una camera d’albergo.',
    'Cambia le lenzuola e lascia accesa solo la luce del comodino.',
    'Raggiungila sotto la doccia.',
    'Dille all’orecchio come pensi di finire la serata.',
    'Stasera niente pigiama.',
    'Mentre si veste, chiedile di aspettare.',
    'Proponi un gioco nuovo e lascia a lei le regole.',
    'Baciala appena apre la porta, prima di salutarla.',
    'Sposta la sveglia di domattina un’ora più tardi.',
    'Un aperitivo fuori e una scusa per tornare a casa presto.',
  ],
};

/** Consigli in più per il sabato e la domenica. */
const weekend: Record<Band, string[]> = {
  0: [
    'Sabato mattina lasciala dormire e pensa tu alla colazione.',
    'Sabato fai tu le commissioni e lasciale la mattina libera.',
    'Porta la colazione a letto e rimanda ogni impegno a dopo pranzo.',
  ],
  1: [
    'Proponi una colazione fuori, nel bar che preferisce.',
    'Una gita di mezza giornata in un posto dove non siete mai stati.',
    'Domenica sera cucinate insieme e apparecchiate con cura.',
  ],
  2: [
    'Organizza una passeggiata in un mercato o in un borgo vicino.',
    'Proponi una mostra o un museo che lei voleva vedere.',
    'Invita a cena gli amici con cui lei sta bene.',
  ],
  3: [
    'Prenota un tavolo per due in un posto nuovo.',
    'Sabato sera vestitevi bene anche se restate in casa.',
    'Una colazione lunga a letto, senza telefoni.',
  ],
  4: [
    'Sabato mattina la sveglia può restare spenta.',
    'Prenota una notte fuori, anche a pochi chilometri da casa.',
    'Domenica pomeriggio tieni lontani ospiti e impegni.',
  ],
};

const PREFIX: Record<Band, string> = { 0: 'cocc', 1: 'tene', 2: 'equi', 3: 'calo', 4: 'picc' };

function toTip(entry: string | [string, Phase[]] | Entry, id: string, band: Band): Tip {
  const e: Entry = typeof entry === 'string' ? { text: entry } : Array.isArray(entry) ? { text: entry[0], phases: entry[1] } : entry;
  const tip: Tip = { id, text: e.text, band };
  if (e.phases) tip.phases = e.phases;
  if (e.note) tip.withNote = { field: e.note[0], text: e.note[1] };
  return tip;
}

/** Gli id restano stabili: i voti salvati si riferiscono a questi. */
export const TIPS: readonly Tip[] = (Object.keys(raw) as unknown as Band[]).flatMap((key) => {
  const band = Number(key) as Band;
  return [
    ...raw[band].map((entry, i) => toTip(entry, `${PREFIX[band]}-${String(i + 1).padStart(2, '0')}`, band)),
    ...weekend[band].map((text, i): Tip => ({ id: `${PREFIX[band]}-w${String(i + 1).padStart(2, '0')}`, text, band, weekend: true })),
  ];
});

/** Testo di un consiglio, da solo o con la variante che usa la nota. */
export type TipTexts = Record<string, string | [text: string, withNote: string]>;

/** Gli stessi consigli con i testi di un'altra lingua: id, fasce e fasi restano quelli, e con loro i voti. */
export function localizeTips(texts: TipTexts): readonly Tip[] {
  return TIPS.map((tip) => {
    const entry = texts[tip.id];
    const [text, note] = typeof entry === 'string' ? [entry, undefined] : (entry ?? ['', undefined]);
    return { ...tip, text, ...(tip.withNote ? { withNote: { ...tip.withNote, text: note ?? '' } } : {}) };
  });
}
