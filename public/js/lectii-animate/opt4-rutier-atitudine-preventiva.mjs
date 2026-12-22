// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Atitudine preventivă
// (comportamente preventive în opoziție cu cele nepreventive; dialoguri între participanții la trafic; studii de caz). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-atitudine-preventiva', titlu: 'Atitudine preventivă: participanți responsabili la trafic', icon: '🧠', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-atitudine-preventiva'] };
export const CAPITOLE = ['Pornim', 'Preventiv sau nu', 'Dialoguri în trafic', 'Studii de caz', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const PARTICIPANTI = [
  { k: 'pieton', e: '🚶', l: 'pietonul', x: 90, y: 150, m: 80 },
  { k: 'bici', e: '🚴', l: 'biciclistul', x: 237, y: 150, m: 80 },
  { k: 'sofer', e: '🚗', l: 'șoferul', x: 387, y: 150, m: 80 },
  { k: 'pasager', e: '🧒', l: 'pasagerul', x: 534, y: 150, m: 80 },
];
const DOUA = [
  et('da', '✅ preventiv', 160, 60, '#bbf7d0', 26),
  et('nu', '❌ nepreventiv', 464, 60, '#fecdd3', 26),
  et('d1', 'respect regulile', 160, 140, '#bbf7d0', 20),
  et('n1', 'încalc regulile', 464, 140, '#fecdd3', 20),
  et('d2', 'mă gândesc dinainte', 160, 210, '#bbf7d0', 20),
  et('n2', '„nu se întâmplă nimic”', 464, 210, '#fecdd3', 20),
  et('d3', 'mă asigur că sunt văzut', 160, 280, '#bbf7d0', 20),
  et('n3', '„ceilalți au grijă de mine”', 464, 280, '#fecdd3', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi vorbim despre toți cei care folosesc drumul și despre cum putem fi participanți responsabili la trafic.', s: { obiecte: PARTICIPANTI } },
  { c: 'B', poza: 'arata', t: 'Participanții la trafic sunt pietonii, bicicliștii, șoferii și pasagerii. Fiecare are regulile lui. Drumul e sigur doar dacă toți le respectă și se gândesc unii la alții.', s: { obiecte: PARTICIPANTI } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit expresia „atitudine preventivă”. Ce înseamnă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'A avea o atitudine preventivă înseamnă să respecți regulile și să te gândești dinainte ce s-ar putea întâmpla. Te întrebi: ce-ar fi dacă mașina aceea nu oprește? Și ești pregătit.', s: { obiecte: DOUA.filter((o) => o.k.startsWith('d')) } },
  { c: 'B', poza: 'arata', t: 'Atitudinea nepreventivă e opusul: cineva încalcă regulile și crede că nu se întâmplă nimic. Sau se bazează doar pe ceilalți: lasă că mă vede șoferul.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Un exemplu: chiar și pe trecerea de pietoni, pietonul prevăzător se uită spre șofer. Când e posibil, îi prinde privirea și se asigură că mașina a oprit, apoi traversează.', s: { obiecte: [{ k: 'pieton', e: '🚶', x: 160, y: 160, m: 100 }, et('ochi', '👀 ↔️ 👀', 312, 160, '#fde68a', 30), { k: 'sofer', e: '🚗', x: 470, y: 160, m: 110 }, et('priv', 'mă asigur că m-a văzut și a oprit', 312, 290, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Care comportament este preventiv?', var: ['mă asigur că mașina a oprit, apoi traversez', 'traversez, sigur mă vede șoferul', 'trec pe roșu, nu vine nimeni'], corect: 'mă asigur că mașina a oprit, apoi traversez', bine: 'Corect! Te-ai gândit dinainte și te-ai asigurat. Asta e atitudine preventivă.', rau: 'A crede că șoferul te vede sigur sau a trece pe roșu sunt atitudini nepreventive. Prevăzătorul se asigură înainte.' }, s: { obiecte: DOUA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să ascultăm ce își spun participanții la trafic. Mai întâi, un șofer vorbește cu un pieton.', s: { obiecte: cu(PARTICIPANTI, ['pieton', 'sofer'], { lumina: true }) } },
  { c: 'C', poza: 'arata', t: 'Pietonul: Eu traversez doar pe zebră, iar seara port ceva reflectorizant. Dumneavoastră ce ne rugați?' },
  { c: 'B', poza: 'arata', t: 'Șoferul: Vă rog să nu apăreți brusc dintre mașinile parcate. Eu încetinesc la trecere, dar dacă cineva iese în fugă de după o mașină, nu-l văd la timp.', s: { obiecte: [{ k: 'sofer', e: '🚗', x: 200, y: 160, m: 120 }, et('rug', '🙏 nu apăreți brusc', 430, 160, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Acum vorbește un biciclist: Eu semnalizez cu brațul când schimb direcția și am lumini seara. Vă rog, pietoni, nu mergeți pe pista pentru bicicliști.', s: { obiecte: [{ k: 'bici', e: '🚴', x: 200, y: 160, m: 120 }, et('b1', '👋 semnalizez cu brațul', 430, 110, '#bfdbfe', 22), et('b2', '🚫 pietonii nu merg pe pistă', 430, 210, '#bfdbfe', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și eu, când sunt pasager în mașină, ce pot face?' },
  { c: 'B', poza: 'arata', t: 'Pasagerul prevăzător își pune centura la fiecare drum, chiar și la unul scurt. Stă în scaunul potrivit vârstei, coboară pe partea dinspre trotuar și nu deschide ușa fără să se uite.', s: { obiecte: cu(PARTICIPANTI, 'pasager', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce rugăminte are șoferul pentru pietoni?', var: ['să nu apară brusc dintre mașini', 'să traverseze în fugă', 'să meargă pe carosabil'], corect: 'să nu apară brusc dintre mașini', bine: 'Bravo! Dintre mașinile parcate, pietonul se vede prea târziu.', rau: 'Fuga și mersul pe carosabil sunt periculoase. Șoferul ne roagă să nu apărem brusc dintre mașini.' } },
  { c: 'B', q: { text: 'Când își pune pasagerul centura?', var: ['la fiecare drum, chiar și la unul scurt', 'doar pe autostradă', 'doar când plouă'], corect: 'la fiecare drum, chiar și la unul scurt', bine: 'Corect! Centura se pune mereu, înainte de plecare.', rau: 'Centura nu depinde de drum sau de vreme. O punem la fiecare drum, chiar și la unul scurt.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, câteva studii de caz. Primul: Ana are verde la semafor. Vede totuși o mașină care se apropie repede și nu pare să încetinească. Ce face Ana?', s: { obiecte: [{ k: 'sem', e: '🚦', x: 160, y: 160, m: 110 }, { k: 'ana', e: '👧', x: 312, y: 170, m: 90 }, { k: 'masina', e: '🚗', x: 470, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ana are verde, dar o mașină vine repede. Ce face?', var: ['așteaptă să treacă mașina', 'pornește, că are verde', 'aleargă să ajungă prima'], corect: 'așteaptă să treacă mașina', bine: 'Perfect! Chiar dacă are dreptate, Ana se gândește la siguranța ei. Asta e atitudine preventivă.', rau: 'Verdele îi dă voie Anei să treacă, dar șoferul poate să nu oprească. Prevăzătoarea Ana așteaptă.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea caz: Radu merge spre școală cu căștile pe urechi și cu ochii în telefon. Ajunge la trecere fără să-și dea seama. Ce ar trebui să schimbe Radu?', s: { obiecte: [{ k: 'casti', e: '🎧', x: 200, y: 160, m: 100, tai: true }, { k: 'tel', e: '📱', x: 330, y: 160, m: 100, tai: true }, et('r', 'pe stradă: ochii și urechile la drum', 312, 280, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Ce ar trebui să facă Radu pe drumul spre școală?', var: ['să lase căștile și telefonul deoparte', 'să dea muzica mai tare', 'să meargă mai repede'], corect: 'să lase căștile și telefonul deoparte', bine: 'Corect! Pe stradă avem nevoie de ochi și de urechi atente.', rau: 'Cu muzica tare și ochii în telefon, nu observi mașinile. Radu ar trebui să lase căștile și telefonul deoparte.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea caz: Ioana coboară din autobuz și vrea să traverseze chiar prin fața lui. Dar autobuzul o ascunde de mașinile care vin. Ea așteaptă să plece autobuzul și merge la cea mai apropiată trecere de pietoni.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 200, y: 160, m: 130 }, { k: 'ioana', e: '👧', x: 360, y: 180, m: 80 }, et('i', '🦓 merg la trecere', 480, 280, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Ioana a coborât din autobuz. Unde traversează?', var: ['la trecerea de pietoni, după ce pleacă autobuzul', 'prin fața autobuzului oprit', 'prin spatele autobuzului'], corect: 'la trecerea de pietoni, după ce pleacă autobuzul', bine: 'Bravo! Autobuzul oprit ne ascunde de mașini. Ioana a fost prevăzătoare.', rau: 'Autobuzul oprit o ascunde pe Ioana de mașinile care vin. Ea traversează la trecerea de pietoni, după ce pleacă autobuzul.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: jucați în perechi un dialog între doi participanți la trafic. De exemplu, un pieton și un șofer, sau un biciclist și un pieton. Fiecare spune ce face el pentru siguranță și ce îl roagă pe celălalt.', s: { obiecte: [{ k: 'p1', e: '🚶', x: 160, y: 160, m: 100 }, et('dial', '💬 ce fac eu · ce te rog', 312, 160, '#fde68a', 22), { k: 'p2', e: '🚴', x: 470, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am fost șoferul! I-am spus pietonului: mă opresc la zebră, dar te rog, uită-te la mine înainte să pășești.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată un participant responsabil la trafic!', s: { obiecte: [], card: { titlu: '⭐ Atitudine preventivă', randuri: ['Respect regulile și mă gândesc dinainte', 'Mă asigur că șoferul m-a văzut și a oprit', 'Nu apar brusc dintre mașini parcate', 'Pe stradă las deoparte căștile și telefonul', 'În mașină îmi pun centura la fiecare drum'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Atitudinea preventivă înseamnă să respecți regulile și să te gândești dinainte ce s-ar putea întâmpla.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă atitudine preventivă?', 'mă gândesc dinainte la pericole', ['încalc regulile', 'las totul pe seama altora']),
    e('Care e un comportament nepreventiv?', 'trec pe roșu, că nu vine nimeni', ['aștept verdele', 'mă asigur înainte']),
    e('Cine sunt participanții la trafic?', 'pietonii, bicicliștii, șoferii, pasagerii', ['doar șoferii', 'doar pietonii']),
    e('Cum semnalizează biciclistul?', 'cu brațul', ['cu piciorul', 'strigând']),
    e('Unde nu merg pietonii?', 'pe pista pentru bicicliști', ['pe trotuar', 'pe trecerea de pietoni']),
    e('Pe ce parte coborâm din mașină?', 'dinspre trotuar', ['dinspre stradă', 'oricare']),
    e('Ai verde, dar o mașină vine repede. Ce faci?', 'aștept', ['pornesc', 'alerg']),
    e('Cobori din autobuz. Unde traversezi?', 'la trecerea de pietoni', ['prin fața autobuzului', 'prin spatele lui']),
    e('Ce lași deoparte pe stradă?', 'căștile și telefonul', ['ochii atenți', 'vesta reflectorizantă']),
    e('Înainte să pășești pe zebră, te uiți...', 'spre șofer, să văd dacă a oprit', ['în telefon', 'în jos']),
  ];
}
