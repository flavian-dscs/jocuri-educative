// Educație ecologică, clasa a II-a: Reciclarea. Profesor: Frunzi.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'ecologie-reciclarea', titlu: 'Reciclăm corect', icon: '♻️', clasa: 2, materie: 'ecologie', mascota: 'frunzi', catalog: '2-ecologie-reciclarea', joc: '/games/quiz-arena/' };
export const CAPITOLE = ['Pornim', 'Pubelele', 'Sortăm', 'Regula'];

const pubela = (k, bg, c, l, x) => ({ k, box: true, w: '🗑️', bg, c, l, x, y: 290, m: 46 });
const GALBEN = pubela('galben', '#fdd835', '#333', 'plastic, metal', 78);
const ALBASTRU = pubela('albastru', '#1e88e5', '#fff', 'hârtie', 234);
const VERDE = pubela('verde', '#43a047', '#fff', 'sticlă', 390);
const MARO = pubela('maro', '#795548', '#fff', 'resturi', 546);
const PUBELE = [GALBEN, ALBASTRU, VERDE, MARO];
const deSus = (k, e, x = 312) => ({ k, e, x, y: 100, m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Frunzi. Azi învățăm să avem grijă de natură prin reciclare.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să reciclezi?' },
  { c: 'B', poza: 'arata', t: 'A recicla înseamnă că din gunoaie vechi se fac lucruri noi. Dintr-o sticlă veche poate ieși o sticlă nouă!', s: { obiecte: [{ k: 'sticla', e: '🍾', x: 200, y: 150, m: 100 }, { k: 'r', e: '♻️', x: 312, y: 150, m: 80 }, { k: 'noua', e: '🫙', x: 424, y: 150, m: 100 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru asta, sortăm deșeurile în pubele de culori diferite.', s: { obiecte: PUBELE } },
  { c: 'B', poza: 'arata', t: 'În pubela galbenă punem plasticul și metalul: sticle de plastic și doze.', s: { obiecte: [...cu(PUBELE, 'galben', { lumina: true }), deSus('pet', '🧴', 230), deSus('doza', '🥫', 394)] } },
  { c: 'B', poza: 'arata', t: 'În cea albastră punem hârtia și cartonul. În cea verde, sticla. Iar în cea maro, resturile de mâncare.', s: { obiecte: [...cu(PUBELE, ['albastru', 'verde', 'maro'], { lumina: true }), deSus('ziar', '📰', 156), deSus('borcan', '🫙', 312), deSus('mar', '🍏', 468)] } },
  { cap: 2, c: 'B', q: { text: 'În ce pubelă arunci ziarul?', var: ['albastră', 'verde', 'galbenă'], corect: 'albastră', bine: 'Corect! Hârtia merge la albastru.', rau: 'Hârtia și cartonul merg în pubela albastră.' }, s: { obiecte: [...PUBELE, deSus('ziar', '📰')] } },
  { c: 'B', q: { text: 'În ce pubelă arunci doza de suc?', var: ['galbenă', 'albastră', 'maro'], corect: 'galbenă', bine: 'Bravo! Metalul merge la galben.', rau: 'Dozele de metal merg în pubela galbenă.' }, s: { obiecte: [...PUBELE, deSus('doza', '🥫')] } },
  { c: 'B', q: { text: 'În ce pubelă arunci borcanul de sticlă?', var: ['verde', 'galbenă', 'albastră'], corect: 'verde', bine: 'Perfect! Sticla merge la verde.', rau: 'Sticla merge în pubela verde.' }, s: { obiecte: [...PUBELE, deSus('borcan', '🫙')] } },
  { c: 'C', poza: 'bucuros', t: 'De azi, sortez și eu gunoiul acasă!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte culorile pubelelor. Natura îți mulțumește!', s: { obiecte: [], card: { titlu: '⭐ Reciclarea', randuri: ['Galben – plastic și metal', 'Albastru – hârtie și carton', 'Verde – sticlă. Maro – resturi de mâncare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Galben: plastic, metal. Albastru: hârtie. Verde: sticlă. Maro: resturi.' });
  return [
    e('🧴 Sticla de plastic merge la pubela...', 'Sticla de plastic merge la pubela...', 'galbenă', ['verde', 'maro']),
    e('📦 Cutia de carton merge la pubela...', 'Cutia de carton merge la pubela...', 'albastră', ['galbenă', 'verde']),
    e('🍌 Coaja de banană merge la pubela...', 'Coaja de banană merge la pubela...', 'maro', ['albastră', 'galbenă']),
    e('🫙 Borcanul de sticlă merge la pubela...', 'Borcanul de sticlă merge la pubela...', 'verde', ['albastră', 'maro']),
    e('A recicla înseamnă...', 'A recicla înseamnă...', 'a face lucruri noi din deșeuri', ['a arunca totul la un loc', 'a arde gunoiul']),
  ];
}
