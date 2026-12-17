// Comunicare în limba română, clasa pregătitoare: Ghicitori; descoperim mesajul ascuns; „Cutiuța fermecată” (ghicim un obiect prin întrebări). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-ghicitori', titlu: 'Ghicitori: descoperim mesajul ascuns', icon: '🔍', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-ghicitori'] };
export const CAPITOLE = ['Pornim', 'Indiciile', 'Ghicitori', 'Cutiuța fermecată', 'Regula'];

const unul = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 130 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi dezlegăm ghicitori: mesaje care descriu un lucru fără să-i spună numele.' },
  { c: 'C', poza: 'bucuros', t: 'Ce frumos! Îmi plac ghicitorile!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să ghicim, ascultăm cu atenție indiciile. Fiecare indiciu ne spune ceva: cum arată lucrul, ce face, unde stă.', s: { obiecte: unul('🔍') } },
  { c: 'B', q: { text: 'Are mustăți și coadă lungă, prinde șoareci și toarce. Ce este?', var: ['pisica', 'câinele', 'vaca'], corect: 'pisica', bine: 'Bravo! Este pisica. Indiciile au fost mustățile, șoarecii și torsul.', rau: 'Cine prinde șoareci și toarce? Pisica!' }, s: { obiecte: unul('🎁') } },
  { c: 'B', poza: 'bucuros', t: 'Pisica! Ai ascultat toate indiciile și le-ai pus cap la cap.', s: { obiecte: unul('🐱', 'pisica') } },
  { cap: 2, c: 'B', q: { text: 'Căsuța în spinare o port, încet merg și nu mă grăbesc. Cine sunt?', var: ['melcul', 'iepurele', 'vrabia'], corect: 'melcul', bine: 'Corect! Melcul își poartă căsuța în spinare.', rau: 'Cine merge încet, cu căsuța în spinare? Melcul.' }, s: { obiecte: unul('🎁') } },
  { c: 'B', q: { text: 'Dinți are, dar nu mușcă; prin păr trece și-l descurcă. Ce este?', var: ['pieptenele', 'foarfeca', 'periuța de dinți'], corect: 'pieptenele', bine: 'Bravo! Pieptenele are dinți și ne descurcă părul.', rau: 'Cu ce ne pieptănăm? Cu pieptenele, care are dinți.' } },
  { c: 'B', q: { text: 'Are patru picioare, dar nu merge; pe ea mâncăm și scriem. Ce este?', var: ['masa', 'câinele', 'patul'], corect: 'masa', bine: 'Corect! Masa are patru picioare, dar nu merge.', rau: 'Pe ce mâncăm și scriem? Pe masă.' } },
  { c: 'B', q: { text: 'Ziua strălucește sus pe cer, ne încălzește și ne luminează. Ce este?', var: ['soarele', 'luna', 'becul'], corect: 'soarele', bine: 'Bravo! Soarele ne încălzește și ne luminează ziua.', rau: 'Cine ne încălzește ziua de sus, de pe cer? Soarele.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un joc: Cutiuța fermecată! În cutie e ascuns un lucru. Ca să-l ghicim, punem întrebări: Ce formă are? E moale sau tare? La ce folosește?', s: { obiecte: [{ k: 'd', e: '🎁', x: 312, y: 150, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce formă are? Și la ce folosește?' },
  { c: 'B', poza: 'arata', t: 'Este rotund, sare când îl arunci și ne jucăm cu el în curte.', s: { obiecte: [{ k: 'd', e: '🎁', x: 312, y: 150, m: 150, lumina: true }] } },
  { c: 'B', q: { text: 'Ce este în cutiuță?', var: ['mingea', 'cartea', 'perna'], corect: 'mingea', bine: 'Bravo! Este mingea: rotundă, sare și ne jucăm cu ea.', rau: 'Rotundă, sare și ne jucăm cu ea: este mingea.' } },
  { c: 'B', poza: 'bucuros', t: 'Era mingea! Ai pus întrebări bune și ai ghicit.', s: { obiecte: unul('⚽', 'mingea') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la o ghicitoare ascultăm toate indiciile și ne întrebăm cum arată lucrul și ce face.', s: { obiecte: [], card: { titlu: '⭐ Ghicitorile', randuri: ['Ascultăm toate indiciile.', 'Ne întrebăm: cum arată? ce face?', 'Răspundem: Este ...'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ascultă toate indiciile: cum arată, ce face, unde stă.' });
  return [
    e('Are trompă lungă și urechi mari. Ce este?', 'elefantul', ['girafa', 'ursul']),
    e('Picură din nori și udă florile. Ce este?', 'ploaia', ['vântul', 'zăpada']),
    e('Are patru roți și claxon și ne duce la bunici. Ce este?', 'mașina', ['bicicleta', 'avionul']),
    e('Albă și rece, cade iarna din cer. Ce este?', 'zăpada', ['ploaia', 'frunza']),
    e('Are pagini cu povești și coperți. Ce este?', 'cartea', ['creionul', 'mingea']),
    e('Ce întrebare ne ajută să ghicim un lucru ascuns?', 'Ce formă are?', ['Cum te cheamă?', 'Cât e ceasul?']),
  ];
}
