// Arte vizuale și abilități practice, clasa a II-a: mesajul practic (indicatoare, pictograme, etichete,
// ne informează la fel pe toți) și mesajul artistic (tablouri, sculpturi: ne trezesc emoții). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-mesaj', titlu: 'Mesaj practic și mesaj artistic', icon: '🪧', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-mesaj-practic-artistic'] };
export const CAPITOLE = ['Pornim', 'Mesajul practic', 'Mesajul artistic', 'Le deosebim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am căutat detaliile din imagini. Azi aflăm că imaginile ne trimit mesaje și că există două feluri de mesaje.' },
  { c: 'C', poza: 'gandeste', t: 'Un mesaj nu se scrie cu litere?' },
  { c: 'B', poza: 'arata', t: 'Nu doar! O imagine ne poate spune ceva fără niciun cuvânt. Privește trei imagini pe care le întâlnești pe drum.', s: { obiecte: rand([['trecere', '🚸', 'trecere de pietoni'], ['stop', '🛑', 'oprire'], ['spital', '🏥', 'spital']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acesta este mesajul practic. El ne dă o informație sau ne spune ce să facem. Trebuie să fie scurt, clar și înțeles la fel de toată lumea.', s: { obiecte: coloanaCuv([['p1', 'Ne dă o informație'], ['p2', 'Ne spune ce să facem'], ['p3', 'Toți îl înțeleg la fel']], 110) } },
  { c: 'B', poza: 'arata', t: 'Mesaje practice găsim pe indicatoare, pe afișe, pe etichete și pe uși. Desenele simple care țin locul cuvintelor se numesc pictograme.', s: { obiecte: rand([['wc', '🚻', 'toaletă'], ['reciclare', '♻️', 'reciclare'], ['fumat', '🚭', 'fumatul interzis'], ['apa', '🚰', 'apă de băut']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce face un mesaj practic?', var: ['ne dă o informație', 'ne spune o glumă', 'ne încurcă'], corect: 'ne dă o informație', bine: 'Corect! Mesajul practic ne informează repede și clar.', rau: 'Mesajul practic ne dă o informație sau ne spune ce să facem.' } },
  { c: 'C', poza: 'bucuros', t: 'Pe cutia de lapte am văzut desenul unei văcuțe!', s: { obiecte: rand([['lapte', '🥛', 'cutia de lapte'], ['vaca', '🐄', 'eticheta']], 150, { m: 100 }) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Desenul de pe etichetă ne spune repede ce este în cutie. Și acesta este un mesaj practic.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mesajul artistic îl găsim în tablouri, în sculpturi și în ilustrațiile din cărți. El nu ne dă o regulă, ci ne trezește o emoție: bucurie, liniște, mirare sau dor.', s: { obiecte: rand([['tablou', '🖼️', 'tablou'], ['statuie', '🗿', 'sculptură'], ['carte', '📖', 'ilustrație']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Privește un tablou cu marea liniștită la apus. Unul simte liniște, altul se gândește la vacanță. Fiecare simte altceva, și e bine așa!', s: { obiecte: [{ k: 'apus', e: '🌅', x: 312, y: 150, m: 140, lumina: true }] } },
  { c: 'B', q: { text: 'Privim același tablou. Simțim cu toții la fel?', var: ['nu, fiecare altceva', 'da, exact la fel'], corect: 'nu, fiecare altceva', bine: 'Bravo! Mesajul artistic îl simte fiecare în felul lui.', rau: 'Un tablou îl simte fiecare altfel. Nu există un singur răspuns corect.' } },
  { c: 'C', poza: 'gandeste', t: 'Atunci cum aflu ce spune un tablou?' },
  { c: 'B', poza: 'arata', t: 'Te întrebi pe rând: ce văd, ce culori a ales pictorul și ce simt eu când îl privesc.', s: { obiecte: coloanaCuv([['i1', 'Ce văd?'], ['i2', 'Ce culori a ales pictorul?'], ['i3', 'Ce simt eu?']], 110) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să le deosebim! Indicatorul de pe stradă are un mesaj practic. Tabloul cu flori din muzeu are un mesaj artistic.', s: { obiecte: [{ k: 'stop', e: '🛑', x: 170, y: 100, m: 90 }, { k: 'pr', w: 'Mesaj practic', l: 'ne informează', box: true, m: 28, x: 170, y: 230 }, { k: 'tablou', e: '🖼️', x: 454, y: 100, m: 90 }, { k: 'ar', w: 'Mesaj artistic', l: 'ne emoționează', box: true, m: 28, x: 454, y: 230 }] } },
  { c: 'B', q: { text: '🚸 Indicatorul de lângă școală are un mesaj...', rostit: 'Indicatorul de lângă școală ce fel de mesaj are?', var: ['practic', 'artistic'], corect: 'practic', bine: 'Corect! Indicatorul îi anunță pe șoferi că trec copii.', rau: 'Indicatorul ne dă o informație, deci are un mesaj practic.' } },
  { c: 'B', q: { text: 'Un tablou cu flori de câmp are un mesaj...', var: ['artistic', 'practic'], corect: 'artistic', bine: 'Bravo! Tabloul ne bucură privirea și ne trezește o emoție.', rau: 'Tabloul ne trezește o emoție, deci are un mesaj artistic.' } },
  { c: 'B', poza: 'arata', t: 'Uneori le îmbinăm. Afișul pentru serbare ne spune ziua și locul, dar are și desene frumoase, care ne fac să vrem să venim.', s: { obiecte: [{ k: 'afis', e: '🎭', x: 312, y: 110, m: 100 }, ...coloanaCuv([['a1', 'Serbarea clasei: vineri, la ora 12']], 260)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: mesajul practic ne informează, iar mesajul artistic ne emoționează.', s: { obiecte: [], card: { titlu: '⭐ Mesajul unei imagini', randuri: ['Practic: ne informează, toți îl înțeleg la fel', 'Îl găsim pe indicatoare, pictograme, etichete', 'Artistic: ne trezește o emoție', 'Îl găsim în tablouri, sculpturi, ilustrații'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mesajul practic ne dă o informație, la fel pentru toți. Mesajul artistic ne trezește o emoție, iar fiecare o simte altfel.' });
  return [
    e('🛑 Indicatorul de oprire are un mesaj...', 'Indicatorul de oprire ce fel de mesaj are?', 'practic', ['artistic']),
    e('🖼️ Un tablou cu un apus de soare are un mesaj...', 'Un tablou cu un apus de soare ce fel de mesaj are?', 'artistic', ['practic']),
    e('Desenele simple care țin locul cuvintelor se numesc...', null, 'pictograme', ['sculpturi', 'portrete']),
    e('Mesajul artistic ne trezește...', null, 'o emoție', ['o regulă', 'o amendă']),
    e('Un mesaj practic trebuie să fie...', null, 'scurt și clar', ['lung și încurcat', 'ascuns']),
    e('♻️ Semnul de reciclare de pe o cutie este...', 'Semnul de reciclare de pe o cutie ce fel de mesaj este?', 'un mesaj practic', ['un tablou', 'o sculptură']),
  ];
}
