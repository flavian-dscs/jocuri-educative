// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Sunete tari și încete – sunetul se naște din
// vibrații (mâna pe gât); vibrații mari, sunet tare; vibrații mici, sunet încet (orezul pe tobă, rigla ciupită); de
// departe, sunetul se aude mai încet; ordonăm sunete de la încet la tare; exersăm: copilul ordonează și potolește toba
// (materialele moi înghit sunetul); capcanele (tare sau încet nu e subțire sau gros; zgomotul poate fi și încet; și
// muzica plăcută strică auzul dacă e prea tare); aplicăm: urechea se poate strica pentru totdeauna, cum ne protejăm
// (volum cel mult la jumătate, pauze, ne îndepărtăm, antifoane), sunete tari cu un scop, vocea potrivită locului,
// ritmul de la muzică (3 + 2 = 5, 5 × 4 = 20). Varianta De bază: cl2-sunete-tari-incete. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sunete-tari-incete-complet', baza: 'cl2-sunete-tari-incete', titlu: 'Sunete tari și sunete încete', icon: '🔊', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-sunete-tari-incete'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 90, alt = {}) => ({ k, e, l, x, y, m, ...alt });

const SCARA = [...rand([['s1', '🍃', 'foșnetul'], ['s2', '🤫', 'șoapta'], ['s3', '🗣️', 'vorbitul'], ['s4', '🐕', 'lătratul'], ['s5', '🚑', 'sirena']], 150, { m: 70 }), { k: 'sag', w: 'mai încet  ➜  mai tare', x: 312, y: 280, m: 26, c: '#fef9c3' }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi ascultăm pe larg sunetele tari și încete: de unde vine tăria lor, ce este zgomotul și cum ne apărăm auzul.' },
  { c: 'C', poza: 'gandeste', t: 'Când strig, se aude tare. Când șoptesc, abia se aude.' },
  { c: 'B', poza: 'arata', t: 'Știi deja că sunetul se naște din vibrații: ceva tremură foarte repede, înainte și înapoi. Pune mâna pe gât și spune ceva. Simți cum vibrează? Așa se naște vocea ta.', s: { obiecte: [ob('gat', '🗣️', 'mâna pe gât: simți vibrația', 312, 160, 130)] } },
  { c: 'B', q: { text: 'Din ce se naște sunetul?', var: ['din vibrații', 'din lumină', 'din culori'], corect: 'din vibrații', bine: 'Bravo! Orice sunet pornește de la ceva care vibrează.', rau: 'Sunetul se naște din vibrații: ceva tremură foarte repede, ca gâtul tău când vorbești.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Vibrațiile mari dau sunete tari. Vibrațiile mici dau sunete încete. Când lovim toba tare, pielea ei vibrează mult. Când o lovim ușor, vibrează puțin.', s: { obiecte: [ob('t1', '🥁', 'lovim ușor: încet', 180, 170, 90), ob('t2', '🥁', 'lovim tare: tare', 444, 170, 130, { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Putem chiar vedea vibrațiile! Punem câteva boabe de orez pe tobă. La o lovitură ușoară, boabele abia tresar. La o lovitură puternică, ele sar sus.', s: { obiecte: [ob('t1', '🥁', 'lovitură ușoară', 180, 200, 90), { k: 'o1', w: '· · ·', x: 180, y: 130, m: 30, c: '#fef9c3' }, ob('t2', '🥁', 'lovitură puternică', 444, 200, 130, { lumina: true }), { k: 'o2', w: '·   ·   ·', x: 444, y: 60, m: 30, c: '#fef9c3' }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă și cu o riglă: ține-o apăsată pe marginea mesei și ciupește capătul liber. Ciupită ușor, rigla vibrează puțin și sună încet. Ciupită mai tare, vibrează mai larg și sună mai tare.', s: { obiecte: [ob('rg', '📏', 'rigla, la marginea mesei', 312, 150, 120), et('r1', 'ciupită ușor: încet', 180, 290, '#e0f2fe'), et('r2', 'ciupită tare: tare', 444, 290, '#fecaca')] } },
  { c: 'B', q: { text: 'Ciupești rigla mai tare. Cum se aude sunetul?', var: ['mai tare', 'mai încet', 'deloc'], corect: 'mai tare', bine: 'Corect! Rigla vibrează mai larg, așa că sunetul e mai tare.', rau: 'Când o ciupim mai tare, rigla vibrează mai larg. Vibrațiile mari dau un sunet mai tare.' } },
  { c: 'B', poza: 'arata', t: 'Tăria sunetului depinde și de distanță. Același clopoțel se aude tare de aproape și tot mai încet când ne îndepărtăm. De foarte departe, nu-l mai auzim deloc.', s: { obiecte: [ob('cl', '🔔', '', 80, 160, 90), ob('u1', '👂', 'aproape: tare', 210, 160, 90), ob('u2', '👂', 'mai departe: mai încet', 380, 160, 65), ob('u3', '👂', 'foarte departe: deloc', 540, 160, 45)] } },
  { c: 'B', poza: 'arata', t: 'Hai să ordonăm câteva sunete, de la cel mai încet la cel mai tare: foșnetul frunzelor, șoapta, vorbitul, lătratul câinelui și sirena ambulanței.', s: { obiecte: SCARA } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Pot să încerc? Cel mai tare dintre ele este lătratul câinelui!', s: { obiecte: cu(SCARA, 's4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aproape! Câinele latră tare, dar sirena ambulanței e și mai tare. Sirena trebuie auzită de departe, ca mașinile să-i facă loc.', s: { obiecte: cu(SCARA, 's5', { lumina: true }) } },
  { c: 'B', q: { text: 'Care sunet este cel mai încet?', var: ['foșnetul frunzelor', 'vorbitul', 'lătratul câinelui'], corect: 'foșnetul frunzelor', bine: 'Bravo! Frunzele vibrează foarte puțin, așa că foșnetul lor abia se aude.', rau: 'Cel mai încet este foșnetul frunzelor. Vorbitul și lătratul sunt mai tari.' } },
  { c: 'C', poza: 'gandeste', t: 'Vreau ca toba mea să sune mai încet. O lovesc mai ușor!' },
  { c: 'B', poza: 'arata', t: 'Bine gândit! Mai poți pune un prosop pe tobă. Materialele moi, ca prosopul, covorul sau perdeaua, înghit o parte din sunet. De aceea, într-o cameră cu covor, pașii se aud mai încet.', s: { obiecte: [ob('t1', '🥁', 'toba cu prosop', 190, 160, 110), et('pro', 'prosop', 190, 95, '#fbcfe8'), ob('cov', '🛋️', 'covorul și perdeaua', 434, 160, 110)] } },
  { c: 'B', q: { text: 'Ce face un covor gros în cameră?', var: ['face sunetele mai încete', 'face sunetele mai tari'], corect: 'face sunetele mai încete', bine: 'Corect! Materialele moi înghit o parte din sunet.', rau: 'Covorul este moale și înghite o parte din sunet. Sunetele se aud mai încet.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: tare sau încet nu e același lucru cu subțire sau gros. Un fluier cântat încet sună tot subțire. O tobă mare, lovită ușor, sună gros, dar încet.', s: { obiecte: [et('a1', 'fluierul, încet: subțire și încet', 312, 110, '#e0f2fe'), et('a2', 'toba mare, ușor: gros și încet', 312, 190, '#fed7aa'), et('a3', 'tăria arată cât de mari sunt vibrațiile', 312, 290, '#fef9c3')] } },
  { c: 'B', q: { text: 'Ce arată dacă un sunet e tare sau încet?', var: ['mărimea vibrațiilor', 'dacă e subțire', 'dacă e plăcut'], corect: 'mărimea vibrațiilor', bine: 'Bravo! Vibrațiile mari dau sunete tari, iar cele mici dau sunete încete.', rau: 'Tăria sunetului arată cât de mari sunt vibrațiile. Subțire sau gros e altceva.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zgomotul. Zgomotul este un sunet neplăcut, care ne deranjează. De obicei e tare, ca la șantier. Dar și un sunet încet poate fi zgomot: un robinet care picură toată noaptea nu te lasă să dormi.', s: { obiecte: [ob('z1', '🚧', 'șantierul: zgomot tare', 180, 160, 100), ob('z2', '🚰', 'robinetul care picură: zgomot încet', 444, 160, 100)], creta: ['zgomot = sunet neplăcut, care ne deranjează'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: și un sunet plăcut ne poate strica urechile, dacă e prea tare și durează mult. Muzica preferată, dată la maximum în căști, dăunează auzului la fel ca zgomotul.', s: { obiecte: [ob('cas', '🎧', 'muzica preferată, la maximum', 312, 150, 120), { k: 'x', e: '🚫', x: 312, y: 150, m: 150 }], creta: [] } },
  { c: 'B', q: { text: 'Muzica ta preferată, foarte tare, ore întregi. Îți strică urechile?', var: ['da', 'nu'], corect: 'da', bine: 'Corect! Chiar și un sunet plăcut dăunează, dacă e prea tare și durează mult.', rau: 'Da. Și muzica plăcută strică auzul, dacă e prea tare și o ascultăm mult timp.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'În ureche sunt niște celule foarte fine, ca niște firișoare, care ne ajută să auzim. Zgomotul puternic le poate strica, iar ele nu se mai refac. De aceea avem grijă de auz de mici.', s: { obiecte: [ob('ur', '👂', 'celule fine, ca niște firișoare', 312, 160, 140)] } },
  { c: 'B', poza: 'arata', t: 'Cum ne protejăm? În căști ținem volumul cel mult la jumătate și facem pauze. Lângă un zgomot puternic ne îndepărtăm și ne acoperim urechile. Nu țipăm la urechea nimănui și nu băgăm obiecte în ureche.', s: { obiecte: rand([['p1', '🔉', 'volum cel mult la jumătate'], ['p2', '⏸️', 'pauze'], ['p3', '🙉', 'acoperim urechile'], ['p4', '🏃', 'ne îndepărtăm']], 160, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'Muncitorii de pe șantier poartă antifoane: niște căști groase, care opresc o mare parte din zgomot. Ele nu cântă muzică, doar apără urechile.', s: { obiecte: [ob('mu', '👷', 'muncitorul cu antifoane', 312, 160, 130)] } },
  { c: 'B', q: { text: 'Ce poartă muncitorul care sparge asfaltul cu ciocanul pneumatic?', var: ['antifoane', 'căști cu muzică', 'ochelari de soare'], corect: 'antifoane', bine: 'Bravo! Antifoanele opresc o mare parte din zgomot și îi apără auzul.', rau: 'Muncitorul poartă antifoane. Căștile cu muzică ar adăuga și mai mult sunet în urechi.' } },
  { c: 'B', poza: 'arata', t: 'Unele sunete sunt tari cu un scop: sirena, alarma de incendiu și clopoțelul trebuie auzite de toți. Vocea noastră însă o potrivim locului: la bibliotecă și la spital vorbim în șoaptă, iar pe terenul de joacă putem striga.', s: { obiecte: rand([['a1', '🚑', 'sirena'], ['a2', '🚨', 'alarma de incendiu'], ['a3', '🔔', 'clopoțelul']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'La ora de muzică batem un ritm: trei bătăi tari și două încete. O tură are deci cinci bătăi. Cântăm ritmul de patru ori. Câte bătăi sunt în total?', s: { obiecte: [{ k: 'b1', w: '🥁🥁🥁', x: 220, y: 120, m: 60 }, { k: 'b2', w: '🥁🥁', x: 440, y: 130, m: 36 }, et('e1', 'tare', 220, 200, '#fecaca'), et('e2', 'încet', 440, 200, '#e0f2fe')], creta: ['3 + 2 = 5 bătăi într-o tură', '5 × 4 = ?'], cretaY: 300 } },
  { c: 'B', q: { text: '5 × 4 = ?', rostit: 'Cinci ori patru. Câte bătăi sunt?', var: [20, 9, 24], corect: 20, bine: 'Bravo! Cinci ori patru fac douăzeci de bătăi.', rau: 'O tură are cinci bătăi și o cântăm de patru ori. Cinci ori patru fac douăzeci.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Vibrații mari, sunet tare. Iar urechile mele le apăr de zgomot!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre sunetele tari și încete.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sunete tari și încete', randuri: ['Vibrații mari: sunet tare. Vibrații mici: sunet încet.', 'De departe, sunetul se aude mai încet.', 'Zgomotul este un sunet neplăcut, care deranjează.', 'Sunetele prea tari strică auzul, chiar și muzica.', 'Volum mic în căști, pauze, departe de zgomot.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vibrațiile mari fac sunete tari, iar cele mici fac sunete încete. Zgomotul puternic strică auzul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care sunet este încet?', null, 'foșnetul frunzelor', ['sirena', 'tunetul']),
    b('Din ce se naște sunetul?', null, 'din vibrații', ['din lumină', 'din culori'], 'Orice sunet pornește de la ceva care vibrează.'),
    b('Unde vorbim în șoaptă?', null, 'la bibliotecă', ['pe terenul de joacă'], 'În bibliotecă și la spital vorbim încet, ca să nu-i deranjăm pe ceilalți.'),
    // mediu
    e('Ce fel de sunet dau vibrațiile mari?', null, 'un sunet tare', ['un sunet încet']),
    e('Cum se aude un clopoțel de departe?', null, 'mai încet', ['mai tare'], 'Cu cât ne îndepărtăm, cu atât sunetul se aude mai încet.'),
    e('Ce poartă muncitorii ca să-și apere urechile?', null, 'antifoane', ['căști cu muzică', 'ochelari'], 'Antifoanele opresc o mare parte din zgomot.'),
    // de gândire
    e('Ritmul are 3 bătăi tari și 2 încete. Îl cânți de 3 ori. Câte bătăi sunt?', 'Ritmul are trei bătăi tari și două încete. Îl cânți de trei ori. Câte bătăi sunt?', 15, [8, 18], 'Află întâi câte bătăi are o tură, apoi înmulțește cu numărul de ture.'),
    e('Un robinet picură încet toată noaptea și nu te lasă să dormi. Este zgomot?', null, 'da, ne deranjează', ['nu, e încet'], 'Zgomotul este orice sunet neplăcut, care ne deranjează, chiar dacă e încet.'),
  ];
}
