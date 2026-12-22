// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Folosim resursele cu grijă: reutilizare creativă.
// Ce sunt resursele; reducem, reutilizăm, reciclăm; reutilizarea creativă (o viață nouă pentru obiectele vechi),
// cu reguli de siguranță; un proiect simplu: suportul de creioane. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-reutilizare-creativa', titlu: 'Folosim resursele cu grijă: reutilizare creativă', icon: '♻️', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-reutilizare-creativa'] };
export const CAPITOLE = ['Pornim', 'Resursele', 'Reducem, reutilizăm, reciclăm', 'Viață nouă', 'Lucrăm în siguranță', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const RESURSE = rand([['apa', '💧', 'apă'], ['en', '⚡', 'energie'], ['lemn', '🪵', 'lemn'], ['hart', '📄', 'hârtie'], ['plast', '🧴', 'plastic']], 150, { m: 72 });
const TREI_R = coloanaCuv([['red', '➖ REDUCEM: folosim mai puțin'], ['reu', '🔁 REUTILIZĂM: folosim din nou'], ['rec', '♻️ RECICLĂM: sortăm deșeurile']], 100, { m: 26, bg: '#bbf7d0' }, 85);
const vn = (k, din, ce, y) => [{ k: `${k}a`, e: din, x: 70, y, m: 64 }, { k: `${k}s`, e: '➡️', x: 165, y, m: 40 }, et(`${k}b`, ce, 410, y, '#fde68a', 20)];
const IDEI = [...vn('i1', '🫙', 'borcan → suport de creioane', 70), ...vn('i2', '📦', 'cutie → căsuță pentru jucării', 160), ...vn('i3', '🧻', '2 tuburi → binoclu de joacă', 250), ...vn('i4', '👕', 'tricou vechi → sacoșă', 330)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Azi devenim inventatori care nu aruncă nimic degeaba. Vom da o viață nouă lucrurilor vechi!', s: { obiecte: [{ k: 'cutie', e: '📦', x: 220, y: 150, m: 120 }, { k: 'stea', e: '✨', x: 410, y: 150, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Viață nouă? Eu credeam că lucrurile vechi merg direct la gunoi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să facem orice lucru, folosim resurse. Resursele sunt tot ce ne dă natura și ce folosim ca să trăim: apa, energia, lemnul, hârtia sau materialele din care se face plasticul.', s: { obiecte: RESURSE } },
  { c: 'B', poza: 'arata', t: 'Resursele nu sunt fără sfârșit. Pentru o foaie de hârtie se taie copaci. Pentru o sticlă se folosesc apă și energie. De aceea le folosim cu grijă.', s: { obiecte: cu(RESURSE, ['lemn', 'hart'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce folosim resursele cu grijă?', var: ['pentru că nu sunt fără sfârșit', 'pentru că nu folosesc la nimic', 'pentru că sunt urâte'], corect: 'pentru că nu sunt fără sfârșit', bine: 'Corect! Resursele se pot termina, așa că le folosim cu grijă.', rau: 'Resursele ne sunt foarte folositoare, dar se pot termina. De aceea le folosim cu grijă.' }, s: { obiecte: RESURSE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Există trei reguli ușor de ținut minte. Reducem: folosim mai puțin. Reutilizăm: folosim din nou. Reciclăm: sortăm deșeurile, ca din ele să se facă lucruri noi.', s: { obiecte: TREI_R } },
  { c: 'B', poza: 'arata', t: 'Reducem când scriem pe ambele fețe ale foii sau când luăm la cumpărături o sacoșă de pânză. Așa folosim mai puține resurse.', s: { obiecte: cu(TREI_R, 'red', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Reutilizăm când un lucru vechi primește o nouă folosință. Iar dacă îl transformăm cu imaginație, îi spunem reutilizare creativă.', s: { obiecte: cu(TREI_R, 'reu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Reciclăm când punem hârtia, plasticul, metalul și sticla în pubelele potrivite. Din ele se pot face apoi lucruri noi.', s: { obiecte: cu(TREI_R, 'rec', { lumina: true }) } },
  { c: 'B', q: { text: 'Scrii pe ambele fețe ale foii. Ce regulă respecți?', var: ['reducem', 'reciclăm', 'nicio regulă'], corect: 'reducem', bine: 'Bravo! Folosești mai puțină hârtie, deci reduci.', rau: 'Când folosim mai puțină hârtie, reducem.' }, s: { obiecte: TREI_R } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uite câteva idei de reutilizare creativă. Un borcan devine suport de creioane. O cutie devine căsuță pentru jucării. Două tuburi de carton devin un binoclu de joacă. Un tricou vechi devine sacoșă.', s: { obiecte: IDEI } },
  { c: 'C', poza: 'bucuros', t: 'Ce tare! Din cutia de pantofi pot face un garaj pentru mașinuțe!' },
  { c: 'B', poza: 'arata', t: 'Exact așa gândește un inventator! Te uiți la un obiect și te întrebi: ce altceva ar putea deveni? Pentru cine ar fi util?', s: { obiecte: [{ k: 'cutie2', e: '📦', x: 180, y: 150, m: 110 }, { k: 'sag2', e: '➡️', x: 312, y: 150, m: 60 }, { k: 'garaj', e: '🚗', l: 'garaj', x: 444, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Reutilizarea creativă are două câștiguri. Nu mai e nevoie să cumpărăm un obiect nou, iar cel vechi nu ajunge la gunoi. Așa protejăm natura.', s: { obiecte: [et('c1', '✅ nu cumpărăm un obiect nou', 312, 110, '#bbf7d0', 24), et('c2', '✅ mai puține deșeuri', 312, 210, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ce înseamnă reutilizare creativă?', var: ['dăm o folosință nouă unui obiect vechi', 'aruncăm tot ce e vechi', 'cumpărăm mereu lucruri noi'], corect: 'dăm o folosință nouă unui obiect vechi', bine: 'Perfect! Obiectul vechi primește o viață nouă, cu imaginație.', rau: 'Reutilizarea creativă nu înseamnă să aruncăm sau să cumpărăm. Dăm o folosință nouă unui obiect vechi.' }, s: { obiecte: IDEI } },
  { c: 'B', q: { text: 'Ce poate deveni un borcan gol și curat?', var: ['un suport de creioane', 'o minge', 'o pernă'], corect: 'un suport de creioane', bine: 'Corect! Un borcan curat ține foarte bine creioanele.', rau: 'Un borcan nu poate fi minge sau pernă, dar poate ține creioanele.' }, s: { obiecte: IDEI } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Pot să folosesc orice găsesc prin casă?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar. Folosim doar obiecte curate, spălate și fără margini tăioase. Nu folosim sticlă spartă, cutii de conserve tăiate sau ambalaje de la produse de curățenie.', s: { obiecte: [{ k: 's1', e: '🥫', x: 156, y: 140, m: 90, tai: true }, { k: 's2', e: '🧪', x: 312, y: 140, m: 90, tai: true }, { k: 's3', e: '📦', x: 468, y: 140, m: 90 }, et('sig', 'doar obiecte curate și sigure', 312, 300, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Foarfeca o folosim atent, cu vârful în jos, iar pentru tăieturile grele cerem ajutorul unui adult. Și întrebăm mereu înainte să luăm un obiect: poate cineva din casă încă are nevoie de el.', s: { obiecte: [{ k: 'foarfeca', e: '✂️', x: 200, y: 140, m: 100 }, { k: 'adult', e: '🧑', x: 430, y: 140, m: 100 }, et('ajut', 'cer ajutorul unui adult', 312, 300, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Ce obiect NU folosim la reutilizarea creativă?', var: ['un borcan spart', 'o cutie de carton curată', 'un tub de hârtie'], corect: 'un borcan spart', bine: 'Bravo! Sticla spartă ne poate tăia, așa că nu o folosim.', rau: 'Cutia curată și tubul sunt sigure. Un borcan spart are margini tăioase, deci nu îl folosim.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: un suport de creioane. Ia o cutie mică de carton sau un tub mai gros. Îmbracă-l în hârtie colorată, desenează pe el și lipește-l pe o bază de carton. Gata, ai un obiect nou și util!', s: { obiecte: rand([['p1', '🧻', 'tubul'], ['p2', '🎨', 'decorăm'], ['p3', '✏️', 'creioanele']], 150, { m: 96 }) } },
  { c: 'C', poza: 'bucuros', t: 'Îl fac și pentru colegul meu de bancă! Așa avem amândoi.' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee frumoasă! Te-ai gândit și la nevoile altcuiva. Exact asta facem la Eu fac schimbarea.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: înainte să arunci ceva, întreabă-te ce altceva ar putea deveni.', s: { obiecte: [], card: { titlu: '⭐ Reutilizare creativă', randuri: ['Resursele se pot termina: le folosim cu grijă', 'Reducem, reutilizăm, reciclăm', 'Dăm o viață nouă obiectelor vechi, cu imaginație', 'Doar obiecte curate și sigure; foarfeca, cu grijă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Reducem, reutilizăm, reciclăm. Reutilizarea creativă dă o viață nouă obiectelor vechi, curate și sigure.' });
  return [
    e('Apa, lemnul și energia sunt...', 'resurse', ['jucării', 'deșeuri']),
    e('Reducem înseamnă...', 'folosim mai puțin', ['aruncăm mai mult', 'cumpărăm dublu']),
    e('Reutilizăm înseamnă...', 'folosim din nou', ['ardem', 'aruncăm']),
    e('Reciclăm înseamnă...', 'sortăm deșeurile pentru lucruri noi', ['le ascundem', 'le punem toate la un loc']),
    e('Ce poate deveni o cutie de pantofi?', 'o căsuță pentru jucării', ['o lingură', 'un pahar']),
    e('Un tricou vechi poate deveni...', 'o sacoșă', ['o carte', 'o lampă']),
    e('Ce obiecte folosim la reutilizare?', 'curate și fără margini tăioase', ['sparte', 'murdare']),
    e('Pentru o tăietură grea cu foarfeca...', 'cer ajutorul unui adult', ['mă grăbesc', 'folosesc un cuțit']),
    e('Înainte să iei un obiect din casă...', 'întreb dacă îl pot folosi', ['îl iau pe ascuns', 'îl arunc']),
  ];
}
