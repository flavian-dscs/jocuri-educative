// Matematică și explorarea mediului, clasa a II-a: sunete tari și sunete încete (vibrații mari și mici), zgomotul și efectele lui, cum ne protejăm auzul. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-sunete-tari-incete', titlu: 'Sunete tari și sunete încete', icon: '🔊', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-sunete-tari-incete'] };
export const CAPITOLE = ['Pornim', 'Tare și încet', 'Zgomotul', 'Ne protejăm', 'Regula'];

const SCARA = [['s1', '🤫', 'șoapta'], ['s2', '🗣️', 'vorbitul'], ['s3', '🚗', 'claxonul'], ['s4', '✈️', 'avionul']];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi ascultăm cu atenție: unele sunete sunt tari, altele sunt încete. Aflăm și cum ne apărăm urechile.' },
  { c: 'C', poza: 'bucuros', t: 'Tunetul e tare, iar foșnetul frunzelor e încet!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Știi deja că sunetul se naște din vibrații. Când lovim toba ușor, pielea ei vibrează puțin și sunetul e încet. Când o lovim tare, vibrează mult și sunetul e tare.', s: { obiecte: [{ k: 't1', e: '🥁', l: 'lovim ușor: încet', x: 180, y: 160, m: 90 }, { k: 't2', e: '🥁', l: 'lovim tare: tare', x: 444, y: 160, m: 130, lumina: true }] } },
  { c: 'B', q: { text: 'Cum lovim toba ca să sune încet?', var: ['ușor', 'foarte tare'], corect: 'ușor', bine: 'Bravo! O lovitură ușoară face vibrații mici și un sunet încet.', rau: 'Ca să sune încet, lovim toba ușor. Atunci vibrează puțin.' } },
  { c: 'B', poza: 'arata', t: 'Hai să așezăm câteva sunete în ordine, de la cel mai încet la cel mai tare: șoapta, vorbitul, claxonul mașinii și avionul care decolează.', s: { obiecte: [...rand(SCARA, 150, { m: 80 }), { k: 'sag', w: 'mai încet  ➜  mai tare', x: 312, y: 290, m: 26, c: '#fef9c3' }] } },
  { c: 'B', q: { text: 'Care sunet este cel mai tare?', var: ['avionul care decolează', 'șoapta', 'foșnetul frunzelor'], corect: 'avionul care decolează', bine: 'Corect! Avionul care decolează face un sunet foarte puternic.', rau: 'Cel mai tare este avionul care decolează. Șoapta și foșnetul sunt încete.' } },
  { c: 'B', poza: 'arata', t: 'Și distanța contează. Același claxon se aude tare de aproape și mai încet de departe.', s: { obiecte: [{ k: 'cl', e: '🚗', x: 120, y: 160, m: 90 }, { k: 'u1', e: '👂', l: 'aproape: tare', x: 290, y: 160, m: 80 }, { k: 'u2', e: '👂', l: 'departe: încet', x: 520, y: 160, m: 50 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Sunetele foarte tari și neplăcute, care ne deranjează, se numesc zgomot. Zgomotul puternic dăunează urechilor și ne poate slăbi auzul pentru totdeauna.', s: { obiecte: rand([['z1', '🚧', 'șantierul'], ['z2', '🎆', 'artificiile'], ['z3', '📢', 'megafonul']], 150, { m: 90 }), creta: ['zgomot = sunet puternic, neplăcut'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Zgomotul ne și obosește: ne doare capul și nu ne mai putem concentra. De aceea, în clasă, la bibliotecă și la spital vorbim încet.', s: { obiecte: rand([['l1', '🏫', 'clasa'], ['l2', '📚', 'biblioteca'], ['l3', '🏥', 'spitalul']], 150, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: 'Ce face zgomotul puternic?', var: ['dăunează urechilor', 'ne ajută să dormim', 'ne face auzul mai bun'], corect: 'dăunează urechilor', bine: 'Bravo! Zgomotul puternic ne poate strica auzul.', rau: 'Zgomotul puternic dăunează urechilor și ne obosește.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când ascultăm muzică în căști, ținem volumul mic și facem pauze. Și nu țipăm niciodată la urechea cuiva.', s: { obiecte: [{ k: 'cas', e: '🎧', x: 220, y: 150, m: 100 }, { k: 'vol', e: '🔉', l: 'volum mic', x: 404, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Lângă un zgomot foarte puternic, ca o mașină de găurit sau artificiile, ne îndepărtăm și ne acoperim urechile. Muncitorii de pe șantier poartă căști de protecție pentru urechi.', s: { obiecte: rand([['p1', '🏃', 'ne îndepărtăm'], ['p2', '🙉', 'acoperim urechile'], ['p3', '👷', 'căști de protecție']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Cum ascultăm muzica în căști?', var: ['cu volumul mic', 'foarte tare', 'cât de tare se poate'], corect: 'cu volumul mic', bine: 'Corect! Așa urechile rămân sănătoase.', rau: 'În căști ascultăm muzica cu volumul mic și facem pauze.' } },
  { c: 'B', q: { text: 'Încep artificiile chiar lângă tine. Ce faci?', var: ['mă îndepărtez', 'mă apropii', 'strig și eu'], corect: 'mă îndepărtez', bine: 'Bravo! Și poți să-ți acoperi urechile.', rau: 'Lângă un zgomot puternic ne îndepărtăm și ne acoperim urechile.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Volum mic în căști și cât mai departe de zgomot!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunetele pot fi tari sau încete, iar zgomotul puternic ne strică urechile. Avem grijă de auzul nostru!', s: { obiecte: [], card: { titlu: '⭐ Sunete tari și încete', randuri: ['Vibrații mari: sunet tare. Vibrații mici: sunet încet.', 'Zgomotul puternic dăunează urechilor.', 'Volum mic în căști; ne îndepărtăm de zgomot.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Vibrațiile mari fac sunete tari. Zgomotul puternic dăunează urechilor, așa că ne ferim de el.' });
  return [
    e('Care sunet este încet?', 'șoapta', ['claxonul', 'tunetul']),
    e('Care sunet este tare?', 'tunetul', ['foșnetul frunzelor', 'șoapta']),
    e('Când sună toba mai tare?', 'când o lovim tare', ['când o lovim ușor']),
    e('Cum se numește un sunet puternic și neplăcut?', 'zgomot', ['melodie', 'șoaptă']),
    e('Unde vorbim încet?', 'la bibliotecă', ['pe stadion, la meci']),
    e('Ce poartă muncitorii pe șantier?', 'căști de protecție', ['căști cu muzică', 'ochelari de soare']),
  ];
}
