// Educație fizică, clasa a IV-a: Arbitrajul. Ce știm (arbitrul imparțial, fluierul, semnele de la fotbal și baschet);
// echipa de arbitraj: arbitrul, scorerul, cronometrorul, tușierul (tușa = linia de margine), starterul; semnalele
// auditive și vizuale cu care lucrează împreună (numărul jucătorului arătat scorerului, cronometrorul pornește când
// vede semnalul starterului, stegulețul tușierului); elevul în rolurile de arbitraj la ora de sport, decizia finală a
// arbitrului. Programa: 4-educatie-fizica-arbitrajul. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-arbitrajul', titlu: 'Arbitrul, scorerul, cronometrorul, tușierul', icon: '🚩', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-arbitrajul'] };
export const CAPITOLE = ['Pornim', 'Echipa de arbitraj', 'Semnalele echipei', 'Eu sunt arbitru', 'Regula'];

const ob = (k, e, l, x, y, m = 70) => ({ k, e, l, x, y, m, cls: 'ingust' });
const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ECHIPA = [ob('arb', '🧑‍⚖️', 'arbitrul', 156, 90), ob('sc', '📋', 'scorerul', 312, 90), ob('cr', '⏱️', 'cronometrorul', 468, 90), ob('tu', '🚩', 'tușierul', 208, 240), ob('st', '🏁', 'starterul', 416, 240)];
const FELURI = [ob('aud', '🔊', 'auditive: le auzim', 190, 110, 90), ob('viz', '👀', 'vizuale: le vedem', 434, 110, 90), et('a1', 'fluierul · semnalul sonor', 190, 250, '#e0f2fe', 18), et('v1', 'brațele · cartonașele · stegulețele', 434, 250, '#dcfce7', 18)];
const NUMAR = [ob('arb', '🧑‍⚖️', 'arbitrul arată numărul', 170, 120, 90), et('nr', '✋ 7', 312, 120, '#fde68a', 30), ob('sc', '📋', 'scorerul îl notează', 454, 120, 90)];
const PISTA = [ob('st', '🏁', 'starterul coboară brațul', 130, 130, 80), et('dr', '→ → → → →', 312, 130, '#f8fafc', 24), ob('cr', '⏱️', 'cronometrorul, la sosire', 494, 130, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că arbitrul e imparțial, că fluierul scurt oprește jocul și cunoști semnele de la fotbal și de la baschet. Azi aflăm că arbitrul are o echipă întreagă care îl ajută. Și vei învăța să faci tu parte din ea!', s: { obiecte: ECHIPA } },

  // Echipa de arbitraj
  { cap: 1, c: 'B', poza: 'arata', t: 'Arbitrul conduce jocul și ia deciziile. Dar într-o competiție lucrează o echipă de arbitraj, iar fiecare om din ea are sarcina lui.', s: { obiecte: cu(ECHIPA, 'arb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Scorerul ține scorul. Notează punctele sau golurile fiecărei echipe, iar la baschet notează și faulturile fiecărui jucător.', s: { obiecte: cu(ECHIPA, 'sc', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cronometrorul măsoară timpul: cât durează o repriză sau în cât timp aleargă un coleg o distanță.', s: { obiecte: cu(ECHIPA, 'cr', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine notează punctele fiecărei echipe?', var: ['scorerul', 'cronometrorul', 'starterul'], corect: 'scorerul', bine: 'Corect! Scorerul ține scorul și notează punctele.', rau: 'Cronometrorul măsoară timpul, iar starterul dă startul. Punctele le notează scorerul.' } },
  { c: 'B', poza: 'arata', t: 'Tușierul stă lângă linia de margine a terenului, care se numește tușă. Ridică stegulețul când mingea iese din teren. La fotbal, i se spune și arbitru asistent.', s: { obiecte: cu(ECHIPA, 'tu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Starterul dă startul la alergări. Spune Pe locuri, apoi Gata, apoi dă semnalul, cu fluierul și cu brațul care coboară.', s: { obiecte: cu(ECHIPA, 'st', { lumina: true }) } },
  { c: 'B', q: { text: 'De unde vine numele tușierului?', var: ['de la tușă, linia de margine', 'de la stegulețul colorat', 'de la fluier'], corect: 'de la tușă, linia de margine', bine: 'Bravo! Tușa este linia de margine, iar tușierul stă lângă ea.', rau: 'Tușa este linia de margine a terenului. Tușierul stă lângă ea și urmărește mingea.' } },

  // Semnalele echipei
  { cap: 2, c: 'B', poza: 'arata', t: 'Echipa de arbitraj vorbește prin semnale. Pe cele auditive le auzim: fluierul și semnalul sonor de la sfârșitul unei perioade, la baschet. Pe cele vizuale le vedem: brațele, cartonașele, stegulețele.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Arbitrii lucrează împreună. La baschet, după un fault, arbitrul îi arată scorerului, cu degetele, numărul de pe tricoul jucătorului care a greșit. Scorerul îl notează.', s: { obiecte: NUMAR } },
  { c: 'C', poza: 'gandeste', t: 'Și cronometrorul de unde știe când să pornească ceasul?' },
  { c: 'B', poza: 'arata', t: 'La alergare, cronometrorul stă la sosire, departe de start. Pornește cronometrul când vede semnalul starterului, brațul care coboară. Îl oprește când pieptul alergătorului trece linia de sosire.', s: { obiecte: PISTA } },
  { c: 'B', q: { text: 'Unde stă cronometrorul la o alergare de viteză?', var: ['la linia de sosire', 'lângă starter', 'în tribună'], corect: 'la linia de sosire', bine: 'Corect! De acolo vede semnalul de start și oprește ceasul la sosire.', rau: 'Cronometrorul stă la sosire. De acolo vede semnalul starterului și oprește ceasul când alergătorul trece linia.' } },
  { c: 'B', poza: 'arata', t: 'Tușierul ridică stegulețul când mingea a ieșit și apoi îl înclină în direcția în care atacă echipa care repune mingea. Arbitrul vede semnul și fluieră.', s: { obiecte: [ob('tu', '🚩', 'stegulețul ridicat', 312, 150, 110)] } },

  // Eu sunt arbitru
  { cap: 3, c: 'B', poza: 'arata', t: 'La ora de sport, fiecare copil poate fi pe rând arbitru, scorer, cronometror, tușier sau starter. Profesorul împarte rolurile.', s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'Un arbitru bun e imparțial, stă aproape de joc, fluieră scurt și clar, arată semnul și explică pe scurt. Scorerul și cronometrorul sunt atenți tot timpul și spun rezultatul corect.', s: { obiecte: cu(ECHIPA, ['arb', 'sc', 'cr'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești scorer. Echipa prietenului tău pierde cu un gol. Ce faci?', var: ['notez scorul corect', 'le mai adaug un gol', 'nu mai notez nimic'], corect: 'notez scorul corect', bine: 'Bravo! Cine are un rol de arbitraj e imparțial, chiar și cu prietenii.', rau: 'Scorerul e imparțial: notează exact ce s-a întâmplat, oricine ar câștiga.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă tușierul vede altceva decât arbitrul?' },
  { c: 'B', poza: 'arata', t: 'Tușierul face semnul, iar arbitrul îl ascultă. Dar decizia finală o ia arbitrul. Ajutoarele îl ajută să vadă mai bine, nu decid în locul lui.' },
  { c: 'B', q: { text: 'Cine ia decizia finală într-un joc?', var: ['arbitrul', 'tușierul', 'scorerul'], corect: 'arbitrul', bine: 'Corect! Ajutoarele îi dau informații, iar decizia o ia arbitrul.', rau: 'Tușierul și scorerul îl ajută pe arbitru, dar decizia finală o ia arbitrul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte echipa de arbitraj și ce face fiecare.', s: { obiecte: [], card: { titlu: '⭐ Echipa de arbitraj', randuri: ['Arbitrul conduce jocul și ia decizia finală', 'Scorerul notează punctele și faulturile', 'Cronometrorul măsoară timpul, de la sosire', 'Tușierul, lângă tușă, ridică stegulețul', 'Starterul: Pe locuri, Gata, semnalul', 'Toți sunt imparțiali'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Arbitrul conduce jocul și ia decizia finală. Scorerul notează punctele, cronometrorul măsoară timpul, tușierul urmărește linia de margine, iar starterul dă startul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cine măsoară timpul unei alergări?', null, 'cronometrorul', ['scorerul', 'tușierul']),
    e('Cine dă startul la alergare?', null, 'starterul', ['scorerul', 'tușierul']),
    e('Tușa este...', null, 'linia de margine a terenului', ['mijlocul terenului', 'poarta']),
    e('Fluierul este un semnal...', null, 'auditiv', ['vizual'], 'Semnalele auditive le auzim, pe cele vizuale le vedem.'),
    e('Stegulețul tușierului este un semnal...', null, 'vizual', ['auditiv'], 'Semnalele auditive le auzim, pe cele vizuale le vedem.'),
    e('La baschet, arbitrul arată cu degetele numărul jucătorului care a făcut fault. Cui?', null, 'scorerului', ['spectatorilor', 'starterului'], 'Scorerul notează faulturile fiecărui jucător, așa că arbitrul îi arată numărul.'),
    e('Cronometrorul pornește ceasul când...', null, 'vede semnalul starterului', ['alergătorul ajunge la jumătate', 'aplaudă publicul']),
    e('Tușierul vede altceva decât arbitrul. Cine ia decizia finală?', null, 'arbitrul', ['tușierul', 'căpitanul']),
  ];
}
