// Educație nutrițională (opțional), clasa pregătitoare: Ce mâncăm când facem sport. Profesor: Labo.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-nutritie-mancare-miscare', titlu: 'Ce mâncăm când facem sport', icon: '⚽', clasa: 0, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-educatie-nutritionala-mancare-si-miscare'] };
export const CAPITOLE = ['Pornim', 'Energie', 'Mușchi puternici', 'Apa la sport', 'Regula'];

const box = (k, w, x, y = 150) => ({ k, box: true, w, bg: '#fff3e0', c: '#4e342e', x, y, m: 28 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce mâncăm când facem sport.' },
  { c: 'C', poza: 'bucuros', t: 'Eu joc fotbal și alerg mult!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Când alergi, corpul are nevoie de energie, cum are nevoie mașina de benzină.', s: { obiecte: rand([['alerg', '🏃'], ['energie', '⚡']], 150, { m: 110 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Multă energie ne dau pâinea, pastele, orezul și fructele.', s: { obiecte: rand([['paine', '🍞', 'pâine'], ['paste', '🍝', 'paste'], ['orez', '🍚', 'orez'], ['banana', '🍌', 'fructe']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Ele au carbohidrați. Carbohidrații sunt energie pentru joacă și sport.', s: { obiecte: [box('carbo', '⚡ carbohidrați = energie', 312)] } },
  { c: 'B', q: { text: 'Ce ne dă energie pentru alergat?', var: ['pâinea și fructele', 'sarea', 'gheața'], corect: 'pâinea și fructele', bine: 'Corect! Pâinea și fructele ne dau energie.', rau: 'Pâinea, pastele, orezul și fructele ne dau energie.' }, s: { obiecte: [{ k: 'alerg', e: '🏃', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'După sport, mușchii se refac și cresc. Îi ajută proteinele.', s: { obiecte: [{ k: 'muschi', e: '💪', l: 'proteine', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Proteine găsim în carne, pește, ouă, lapte, iaurt și fasole.', s: { obiecte: [...rand([['carne', '🍗'], ['peste', '🐟'], ['ou', '🥚'], ['lapte', '🥛']], 120, { m: 70 }), box('fasole', 'fasole', 312, 240)] } },
  { c: 'B', poza: 'arata', t: 'Grăsimile sănătoase, din nuci, pește și ulei de măsline, ne ajută să rezistăm mult la efort.', s: { obiecte: [box('nuci', 'nuci', 156), { k: 'peste', e: '🐟', l: 'pește', x: 312, y: 150, m: 80 }, { k: 'masline', e: '🫒', l: 'ulei de măsline', x: 468, y: 150, m: 80 }] } },
  { c: 'B', q: { text: 'Ce ajută mușchii să crească?', var: ['ouăle și laptele', 'bomboanele', 'sucul cu bule'], corect: 'ouăle și laptele', bine: 'Bravo! Ouăle și laptele au proteine.', rau: 'Proteinele din ouă, lapte și carne ajută mușchii.' }, s: { obiecte: [{ k: 'muschi', e: '💪', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și ce mănânc chiar înainte de sport?' },
  { c: 'B', poza: 'arata', t: 'O gustare ușoară: o banană sau o felie de pâine. Nu o masă mare.', s: { obiecte: rand([['banana', '🍌', 'banană'], ['paine', '🍞', 'o felie']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce mâncăm înainte de sport?', var: ['o gustare ușoară', 'o masă foarte mare', 'o pungă de bomboane'], corect: 'o gustare ușoară', bine: 'Corect! O banană e perfectă.', rau: 'Înainte de sport alegem o gustare ușoară, ca o banană.' }, s: { obiecte: [{ k: 'banana', e: '🍌', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Apa este foarte importantă. Bem apă înainte de sport și după sport.', s: { obiecte: rand([['inainte', '💧', 'înainte'], ['minge', '⚽', 'sport'], ['dupa', '💧', 'după']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când transpirăm, pierdem apă. O punem la loc bând câte puțin.', s: { obiecte: rand([['transpir', '💦'], ['apa', '💧']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Când bem apă, la sport?', var: ['înainte și după', 'niciodată', 'doar a doua zi'], corect: 'înainte și după', bine: 'Bravo! Apă înainte și după sport.', rau: 'Bem apă înainte de sport și după sport.' }, s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă acum: fă zece sărituri pe loc, cu grijă. Apoi bea câteva înghițituri de apă.', s: { obiecte: rand([['sar', '🤸'], ['apa', '💧']], 150, { m: 110 }) } },
  { c: 'C', poza: 'bucuros', t: 'Gata! Acum am poftă de o banană!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Mâncare și sport', randuri: ['Energie: pâine, paste, orez, fructe', 'Mușchi: carne, pește, ouă, lapte, fasole', 'Grăsimi bune: nuci, pește, măsline', 'Apă înainte și după sport'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Pâinea și fructele dau energie. Carnea, ouăle și laptele ajută mușchii. Bem apă la sport.' });
  return [
    e('🍌 Înainte de sport, o gustare bună este...', 'o banană', ['o pungă de bomboane', 'un tort']),
    e('🍝 Pastele ne dau...', 'energie', ['somn', 'frig']),
    e('🥚 Ouăle au proteine pentru...', 'mușchi', ['păr verde', 'zbor']),
    e('💧 După sport bem...', 'apă', ['cafea', 'nimic']),
    e('Proteine găsim în...', 'carne și lapte', ['zahăr', 'apă']),
    e('Grăsimi sănătoase găsim în...', 'nuci', ['bomboane', 'suc cu bule']),
    e('💦 Când transpirăm, pierdem...', 'apă', ['păr', 'dinți']),
    e('Înainte de sport nu mâncăm...', 'o masă foarte mare', ['o banană', 'o felie de pâine']),
    e('Carbohidrații ne dau...', 'energie', ['somn', 'sete']),
  ];
}
