import type { Band, Phase, Tip } from '../domain/types';

/**
 * Raccolta dei consigli del giorno, per fascia del termometro:
 * 0 coccole, 1 tenerezza, 2 equilibrio, 3 calore, 4 piccante.
 * `phases` limita un consiglio alle fasi in cui ha senso.
 */
const raw: Record<Band, (string | [string, Phase[]])[]> = {
  0: [
    ['Prepara la borsa dell’acqua calda prima che te la chieda.', ['mestruale']],
    'Stasera cucina tu, qualcosa di caldo e semplice.',
    'Compra il suo cioccolato preferito tornando a casa.',
    'Proponi un film scelto da lei, sul divano, con una coperta.',
    'Fatti carico della spesa di questa settimana.',
    'Massaggiale i piedi mentre guardate la televisione.',
    'Lasciale l’ultima parola sulle piccole cose.',
    ['Prepara una tisana allo zenzero e portagliela.', ['mestruale']],
    'Se è stanca, rimanda la serata fuori senza discutere.',
    ['Rispondi con calma anche se il tono è brusco.', ['premestruale']],
    'Libera la sua sera da una faccenda di casa.',
    'Scaldale il pigiama sul termosifone prima di andare a letto.',
    'Ordina dal suo ristorante preferito e apparecchia tu.',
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
    'Riguardate insieme le foto di un viaggio.',
    'Prendila per mano mentre camminate.',
    'Comprale un mazzo di fiori di stagione.',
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

const PREFIX: Record<Band, string> = { 0: 'cocc', 1: 'tene', 2: 'equi', 3: 'calo', 4: 'picc' };

export const TIPS: readonly Tip[] = (Object.keys(raw) as unknown as Band[]).flatMap((key) => {
  const band = Number(key) as Band;
  return raw[band].map((entry, i): Tip => {
    const [text, phases] = typeof entry === 'string' ? [entry, undefined] : entry;
    const id = `${PREFIX[band]}-${String(i + 1).padStart(2, '0')}`;
    return phases ? { id, text, band, phases } : { id, text, band };
  });
});

/** Riga sotto il consiglio: il motivo, legato alla fase del ciclo. */
export const PHASE_WHY: Record<Phase, string> = {
  mestruale: 'Nei giorni del ciclo lei ha meno energia e spesso qualche dolore.',
  follicolare: 'Dopo il ciclo la sua energia torna a salire.',
  ovulazione: 'Intorno all’ovulazione lei ha più energia e più desiderio.',
  luteale: 'Nella seconda metà del ciclo la sua energia cala a poco a poco.',
  premestruale: 'Nei giorni prima del ciclo lei è più stanca e più sensibile.',
};
