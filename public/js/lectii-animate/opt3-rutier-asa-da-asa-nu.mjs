// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: Așa DA, așa NU în mijloacele de transport în comun
// (perechi de comportamente corecte și greșite în stație, în vehicul și la coborâre; îndreptarea blândă a greșelilor). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-asa-da-asa-nu', titlu: 'Așa DA, așa NU în mijloacele de transport în comun', icon: '✅', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-asa-da-asa-nu'] };
export const CAPITOLE = ['Pornim', 'În stație', 'În vehicul', 'La coborâre', 'Îndreptăm greșelile', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
// O pereche „Așa NU” (sus, roșu) – „Așa DA” (jos, verde).
const pereche = (nu, da) => [et('nu', `❌ Așa NU: ${nu}`, 312, 110, '#fecdd3', 22), et('da', `✅ Așa DA: ${da}`, 312, 250, '#bbf7d0', 22)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi jucăm „Așa DA, așa NU”. Îți arăt fapte din autobuz, tramvai și metrou, iar tu spui dacă sunt corecte.', s: { obiecte: [{ k: 'da', e: '✅', x: 200, y: 170, m: 120 }, { k: 'nu', e: '❌', x: 424, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă găsim o faptă greșită, ce facem?' },
  { c: 'B', poza: 'arata', t: 'O îndreptăm: spunem cum ar fi corect. Semnul roșu înseamnă „Așa NU”, iar semnul verde înseamnă „Așa DA”.', s: { obiecte: [et('nu', '❌ Așa NU', 200, 170, '#fecdd3', 32), et('da', '✅ Așa DA', 424, 170, '#bbf7d0', 32)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima pereche, în stație. Așa NU: un copil stă pe marginea bordurii și se apleacă să vadă dacă vine autobuzul. Așa DA: copilul așteaptă pe trotuar, departe de margine.', s: { obiecte: pereche('pe marginea bordurii', 'departe de margine') } },
  { c: 'B', poza: 'arata', t: 'Așa NU: doi copii se fugăresc prin stație. Așa DA: copiii așteaptă liniștiți lângă adultul lor.', s: { obiecte: pereche('ne fugărim în stație', 'așteptăm liniștiți') } },
  { c: 'B', poza: 'arata', t: 'Și la metrou. Așa NU: un copil stă pe linia de siguranță de pe peron. Așa DA: copilul așteaptă în spatele liniei, până când trenul oprește.', s: { obiecte: pereche('pe linia de siguranță', 'în spatele liniei') } },
  { c: 'B', q: { text: 'Ioana aleargă după autobuzul care tocmai a plecat. Cum este?', var: ['Așa NU: ar fi bine să aștepte următorul', 'Așa DA: așa ajunge mai repede', 'Așa DA, dacă e grăbită'], corect: 'Așa NU: ar fi bine să aștepte următorul', bine: 'Bravo! Alergând după autobuz, Ioana poate aluneca sau poate ieși pe stradă.', rau: 'Chiar dacă e grăbită, alergatul după autobuz nu e sigur. Corect este să aștepte următorul.' } },
  { c: 'B', q: { text: 'Ușile s-au deschis. Matei urcă înaintea celor care coboară. Cum ar fi corect?', var: ['să-i lase întâi să coboare', 'să urce și mai repede', 'să împingă ca să intre'], corect: 'să-i lase întâi să coboare', bine: 'Corect! Întâi coboară ei, apoi urcăm noi.', rau: 'Dacă urcăm înainte să coboare ceilalți, ne înghesuim la ușă. Îi lăsăm întâi să coboare.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În vehicul. Așa NU: un copil stă în picioare și nu se ține de nimic. Așa DA: copilul se ține bine de bară.', s: { obiecte: pereche('nu mă țin de nimic', 'mă țin de bară') } },
  { c: 'B', poza: 'arata', t: 'Așa NU: un copil scoate mâna pe geam. Așa DA: mâinile stau înăuntru, iar geamul doar aerisește vehiculul.', s: { obiecte: pereche('mâna pe geam, afară', 'mâinile înăuntru') } },
  { c: 'B', poza: 'arata', t: 'Așa NU: un copil pune picioarele pe scaun și ghiozdanul pe locul de lângă. Așa DA: picioarele stau jos, iar ghiozdanul stă în brațe sau lângă picioare.', s: { obiecte: pereche('picioarele pe scaun', 'ghiozdanul lângă picioare') } },
  { c: 'B', poza: 'arata', t: 'Așa NU: un copil ascultă muzică tare, fără căști. Așa DA: vorbește încet, iar muzica o ascultă acasă sau încet, în căști.', s: { obiecte: pereche('muzică tare', 'vorbesc încet') } },
  { c: 'B', q: { text: 'Ana vorbește cu șoferul tot drumul, în timpul mersului. Cum îndreptăm fapta?', var: ['nu vorbim cu șoferul în timpul mersului', 'vorbim și mai tare', 'îi arătăm drumul'], corect: 'nu vorbim cu șoferul în timpul mersului', bine: 'Perfect! Așa șoferul este atent la drum.', rau: 'Șoferul trebuie să fie atent la drum. Nu vorbim cu el în timpul mersului.' } },
  { c: 'B', q: { text: 'Urcă un bunic și nu are unde să stea. Care faptă este „Așa DA”?', var: ['îi ofer locul meu', 'mă uit pe geam', 'pun ghiozdanul pe scaun'], corect: 'îi ofer locul meu', bine: 'Bravo! Cedând locul, arăți respect.', rau: 'Bunicul are nevoie să stea jos. „Așa DA” este să-i oferi locul tău.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La coborâre. Așa NU: un copil sare din autobuz înainte să se oprească. Așa DA: coboară după ce autobuzul s-a oprit și ușile s-au deschis.', s: { obiecte: pereche('sar din mers', 'cobor după oprire') } },
  { c: 'B', poza: 'arata', t: 'Așa NU: copilul traversează prin fața autobuzului oprit. Așa DA: așteaptă să plece autobuzul și traversează pe trecerea de pietoni.', s: { obiecte: pereche('prin fața autobuzului', 'pe trecerea de pietoni') } },
  { c: 'B', q: { text: 'Radu a coborât și trece strada prin spatele autobuzului. Cum ar fi corect?', var: ['să aștepte să plece și să treacă pe zebră', 'să treacă mai repede', 'să treacă prin fața autobuzului'], corect: 'să aștepte să plece și să treacă pe zebră', bine: 'Corect! Autobuzul oprit îl ascunde pe Radu de șoferi.', rau: 'Nici prin față, nici prin spate nu e sigur, oricât de repede ar trece. Așteptăm să plece și trecem pe zebră.' } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Am văzut odată un băiat care se sprijinea de ușă. Ce i-aș fi putut spune?' },
  { c: 'B', poza: 'arata', t: 'Îi puteai spune prietenos: „Vino lângă mine și ține-te de bară. Ușile se deschid singure.” Îndreptăm o greșeală cu blândețe, fără să certăm și fără să râdem de cineva.', s: { obiecte: [et('bl', '💬 Vino și ține-te de bară!', 312, 120, '#bfdbfe', 26), et('fb', '🙂 cu blândețe', 312, 240, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'Dacă vezi ceva periculos, spune-i adultului cu care ești sau șoferului. Ei știu ce trebuie făcut.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 200, y: 170, m: 110 }, { k: 'sofer', e: '🧑‍✈️', x: 424, y: 170, m: 110 }] } },
  { c: 'B', q: { text: 'Un coleg stă pe treapta autobuzului. Cum îl ajuți?', var: ['îi spun prietenos să urce și să se țină de bară', 'râd de el', 'îl împing'], corect: 'îi spun prietenos să urce și să se țină de bară', bine: 'Bravo! Așa îndreptăm o greșeală: cu blândețe.', rau: 'Râsul sau împinsul nu ajută. Îi spunem prietenos ce este corect.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: împărțiți o foaie în două. Pe o parte desenați „Așa NU”, iar pe cealaltă „Așa DA”, pentru aceeași situație din autobuz. Apoi faceți o expoziție în clasă.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 200, y: 170, m: 110 }, et('nu', '❌', 380, 170, '#fecdd3', 40), et('da', '✅', 480, 170, '#bbf7d0', 40)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez la „Așa NU” un copil lângă ușă, iar la „Așa DA” același copil ținându-se de bară!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: fiecare „Așa NU” are un „Așa DA”!', s: { obiecte: [], card: { titlu: '⭐ Așa DA', randuri: ['Aștept liniștit, departe de bordură', 'Îi las să coboare, apoi urc', 'Mă țin de bară, mâinile înăuntru', 'Cobor după oprire, trec pe zebră', 'Îndrept greșelile cu blândețe'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Așa DA: așteptăm liniștiți, ne ținem de bară, coborâm după oprire și traversăm pe zebră după ce pleacă autobuzul.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Așa DA în stație:', 'aștept departe de bordură', ['mă joc pe bordură', 'mă fugăresc cu colegii']),
    e('Așa NU la metrou:', 'stau pe linia de siguranță', ['aștept în spatele liniei', 'stau lângă adult']),
    e('Așa DA la urcare:', 'îi las întâi să coboare', ['urc primul, împingând', 'blochez ușa']),
    e('Așa DA în vehicul:', 'mă țin de bară', ['mă sprijin de ușă', 'scot mâna pe geam']),
    e('Așa NU în vehicul:', 'picioarele pe scaun', ['vorbesc încet', 'ghiozdanul lângă picioare']),
    e('Așa DA când urcă un bunic:', 'îi ofer locul', ['mă fac că dorm', 'întorc capul']),
    e('Așa NU la coborâre:', 'sar înainte să se oprească', ['cobor după oprire', 'mă țin de bară']),
    e('Așa DA după coborâre:', 'aștept să plece autobuzul', ['trec prin fața lui', 'trec prin spatele lui']),
    e('Cum îndreptăm greșeala unui coleg?', 'cu blândețe', ['râzând de el', 'certându-l']),
    e('Vezi ceva periculos în autobuz. Cui spui?', 'adultului sau șoferului', ['nimănui', 'doar colegilor, mai târziu']),
  ];
}
