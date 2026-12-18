// Educație fizică, clasa a III-a: Cele trei părți ale încălzirii (alergare ușoară, exerciții de sus în jos, exerciții
// asemănătoare cu ce urmează), respirația potrivită cu mișcarea, junghiul și revenirea după efort. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-incalzirea-respiratia', titlu: 'Încălzirea și respirația în efort', icon: '🔥', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-incalzirea-respiratia'] };
export const CAPITOLE = ['Pornim', 'Încălzirea în trei părți', 'Respirația în efort', 'Revenirea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PARTI = coloanaCuv([['i1', '1. mers și alergare ușoară'], ['i2', '2. exerciții de sus în jos'], ['i3', '3. exerciții ca cele care urmează']], 90, { m: 24, bg: '#fde68a' }, 90);
const SEGMENTE = rand([['g1', '🙆', 'capul'], ['g2', '💪', 'umeri, brațe'], ['g3', '🤸', 'trunchiul'], ['g4', '🦵', 'picioarele']], 150, { m: 72 });
const SEMNE = rand([['m1', '🌡️', 'ne e cald'], ['m2', '😮‍💨', 'respirăm mai repede'], ['m3', '💓', 'inima bate mai tare']], 140, { m: 76 });
const RESP = [et('r1', 'brațele sus, pieptul deschis', 170, 120, '#bbf7d0'), et('r2', 'INSPIRĂM', 170, 200, '#ffffff', 28), et('r3', 'aplecare, pieptul strâns', 454, 120, '#bfdbfe'), et('r4', 'EXPIRĂM', 454, 200, '#ffffff', 28)];
const REVENIRE = coloanaCuv([['v1', 'alergare ușoară'], ['v2', 'mers'], ['v3', 'respirații adânci și întinderi blânde']], 100, { m: 24, bg: '#bfdbfe' }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că înainte de efort facem încălzirea și că inspirăm pe nas. Azi aflăm din ce părți e făcută o încălzire bună și cum potrivim respirația cu mișcarea.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O încălzire bună are trei părți, în această ordine. Întâi mers și alergare ușoară, ca să pornească inima. Apoi exerciții pentru fiecare parte a corpului. La final, câteva exerciții care seamănă cu ce urmează în lecție.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Partea a doua merge de sus în jos: capul, umerii și brațele, trunchiul, apoi picioarele. Așa nu uităm nicio încheietură.', s: { obiecte: SEGMENTE } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă exerciții care seamănă cu ce urmează?' },
  { c: 'B', poza: 'arata', t: 'Dacă urmează săritura în lungime, facem câteva sărituri mici și ușoare. Dacă urmează un joc cu mingea, facem pase încete. Corpul se pregătește exact pentru mișcarea de după.', s: { obiecte: cu(PARTI, 'i3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este prima parte a încălzirii?', var: ['mers și alergare ușoară', 'sărituri mari', 'alergare de viteză'], corect: 'mers și alergare ușoară', bine: 'Corect! Pornim ușor, ca inima să se obișnuiască.', rau: 'Încălzirea începe ușor, cu mers și alergare ușoară. Efortul mare vine mai târziu.' }, s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Cum știm că încălzirea a reușit? Ne este cald, respirăm puțin mai repede și simțim inima bătând mai tare. De obicei, încălzirea durează cam zece minute.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'De unde știm că ne-am încălzit?', var: ['ne e cald', 'ne e frig', 'ne doare'], corect: 'ne e cald', bine: 'Bravo! Căldura e semnul că mușchii sunt pregătiți.', rau: 'După o încălzire reușită ne e cald, iar inima bate mai tare.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În efort, mușchii au nevoie de mai mult aer. De aceea respirăm mai repede și mai adânc. Regula cea mai importantă: nu ne ținem respirația.' },
  { c: 'B', poza: 'arata', t: 'La exerciții potrivim respirația cu mișcarea. Când deschidem pieptul, cu brațele sus sau lateral, inspirăm. Când strângem pieptul, aplecându-ne, expirăm.', s: { obiecte: RESP } },
  { c: 'B', q: { text: 'Ridicăm brațele sus și deschidem pieptul. Ce facem?', var: ['inspirăm', 'expirăm', 'ne ținem respirația'], corect: 'inspirăm', bine: 'Corect! Pieptul se deschide și aerul intră.', rau: 'Când deschidem pieptul, inspirăm. Expirăm când ne aplecăm.' }, s: { obiecte: RESP } },
  { c: 'B', poza: 'arata', t: 'La alergare găsim un ritm: inspirăm pe doi sau trei pași și expirăm pe doi sau trei pași. La alergarea ușoară inspirăm pe nas, iar când efortul crește putem respira și pe gură.', s: { obiecte: [{ k: 'alerg', e: '🏃', m: 100, x: 312, y: 130 }, et('ritm', 'inspir: 2–3 pași    expir: 2–3 pași', 312, 280, '#fef9c3', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori, la alergare, mă înțeapă într-o parte, sub coaste.' },
  { c: 'B', poza: 'arata', t: 'Acela e junghiul. Încetinește, mergi și respiră adânc și rar, cu o expirație lungă. Dacă nu trece, te oprești și îi spui profesorului.' },
  { c: 'B', q: { text: 'Te înțeapă junghiul la alergare. Ce faci?', var: ['încetinesc și respir adânc', 'alerg mai tare', 'mă culc pe jos'], corect: 'încetinesc și respir adânc', bine: 'Bravo! Ritmul mai lent și respirația adâncă îl fac să treacă.', rau: 'La junghi încetinim, mergem și respirăm adânc și rar.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La sfârșitul orei facem invers: alergare ușoară, apoi mers, apoi respirații adânci și întinderi blânde. Inima revine încet la bătăile obișnuite.', s: { obiecte: REVENIRE } },
  { c: 'C', poza: 'bucuros', t: 'Deci încălzirea pornește motorul, iar revenirea îl oprește încet!' },
  { c: 'B', q: { text: 'Ce facem după ultimul exercițiu greu al orei?', var: ['revenirea, încet', 'ne oprim brusc', 'un sprint'], corect: 'revenirea, încet', bine: 'Corect! Motorul se oprește încet, prin mers și respirații adânci.', rau: 'Nu ne oprim brusc. Facem revenirea: alergare ușoară, mers și respirații adânci.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: încălzirea are trei părți, respirația se potrivește cu mișcarea, iar la final facem revenirea.', s: { obiecte: [], card: { titlu: '⭐ Încălzirea și respirația', randuri: ['Încălzirea: alergare ușoară, exerciții de sus în jos, exerciții ca cele care urmează', 'Pieptul se deschide: inspirăm. Pieptul se strânge: expirăm', 'Nu ne ținem respirația; la junghi încetinim', 'La final: revenirea, încet'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Încălzirea începe cu alergare ușoară, continuă cu exerciții de sus în jos și se termină cu exerciții ca cele din lecție. Inspirăm când deschidem pieptul și expirăm când îl strângem. La final facem revenirea.' });
  return [
    e('Exercițiile pentru corp, în încălzire, merg...', null, 'de sus în jos', ['de jos în sus', 'la întâmplare']),
    e('Urmează un joc cu mingea. La finalul încălzirii facem...', null, 'pase încete', ['sărituri mari', 'flotări']),
    e('Ne aplecăm spre vârfuri. Ce facem?', null, 'expirăm', ['inspirăm', 'ne ținem respirația']),
    e('Cât durează, de obicei, încălzirea?', null, 'cam zece minute', ['un minut', 'o oră']),
    e('🏃 La alergarea ușoară inspirăm pe...', 'La alergarea ușoară, pe unde inspirăm?', 'nas', ['gură', 'urechi']),
    e('Junghiul nu trece. Ce faci?', null, 'îi spun profesorului', ['alerg mai tare', 'nu spun nimic']),
  ];
}
