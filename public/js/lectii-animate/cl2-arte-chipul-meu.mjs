// Arte vizuale și abilități practice, clasa a II-a: autoportretul (privim în oglindă, așezăm ochii, nasul,
// urechile), cum arată pe chip bucuria și tristețea și ce culori le potrivim. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-chipul-meu', titlu: 'Chipul meu fericit, chipul meu trist', icon: '🙂', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-chipul-meu-emotii'] };
export const CAPITOLE = ['Pornim', 'Autoportretul', 'Emoțiile', 'Culorile emoțiilor', 'Regula'];

const EMOTII = rand([['fericit', '😄', 'fericit'], ['trist', '😢', 'trist'], ['mirat', '😮', 'mirat'], ['suparat', '😠', 'supărat']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi desenăm un chip pe care îl cunoști foarte bine: chipul tău! Și învățăm cum arată pe față bucuria și tristețea.' },
  { c: 'C', poza: 'gandeste', t: 'Cum se numește desenul în care mă desenez pe mine?' },
  { c: 'B', poza: 'arata', t: 'Se numește autoportret. Portretul arată chipul unei persoane. Autoportretul este portretul pe care artistul și-l face privindu-se pe sine.', s: { obiecte: [{ k: 'oglinda', e: '🪞', x: 200, y: 150, m: 120 }, { k: 'pictor', e: '🧑‍🎨', x: 420, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne privim într-o oglindă. Desenăm un oval mare pentru cap. Ochii nu stau sus de tot, cum ai crede, ci pe la jumătatea ovalului.', s: { obiecte: [{ k: 'oglinda', e: '🪞', x: 312, y: 110, m: 100 }, ...coloanaCuv([['o1', 'Ochii: la jumătatea capului']], 260)] } },
  { c: 'B', poza: 'arata', t: 'Nasul vine între ochi și gură. Urechile stau pe laturi, în dreptul ochilor și al nasului. Apoi adăugăm părul, gâtul și umerii.', s: { obiecte: coloanaCuv([['o1', 'Ochii: la jumătatea capului'], ['o2', 'Nasul: între ochi și gură'], ['o3', 'Urechile: în dreptul ochilor și al nasului']], 110) } },
  { c: 'B', q: { text: 'Unde desenăm ochii pe ovalul capului?', var: ['la jumătate', 'sus de tot', 'lângă bărbie'], corect: 'la jumătate', bine: 'Corect! Ochii stau pe la jumătatea capului.', rau: 'Ochii nu stau sus de tot, ci pe la jumătatea ovalului.' } },
  { c: 'B', poza: 'arata', t: 'Ne uităm atent la detalii: culoarea ochilor, forma părului, pistruii, ochelarii. Ele fac autoportretul să semene cu noi.', s: { obiecte: rand([['ochi', '👀', 'culoarea ochilor'], ['par', '💇', 'părul'], ['ochelari', '👓', 'ochelarii']], 150, { m: 90 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum emoțiile! Când ne bucurăm, colțurile gurii urcă, ochii se micșorează și strălucesc, iar obrajii se ridică.', s: { obiecte: [{ k: 'fericit', e: '😄', l: 'fericit', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Când ne întristăm, colțurile gurii coboară, sprâncenele se lasă, iar uneori apare o lacrimă.', s: { obiecte: [{ k: 'fericit', e: '😄', l: 'fericit', x: 200, y: 150, m: 110 }, { k: 'trist', e: '😢', l: 'trist', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Mai sunt și alte emoții. Mirarea are gura rotundă și sprâncenele ridicate. Supărarea are sprâncenele încruntate.', s: { obiecte: EMOTII } },
  { c: 'B', q: { text: 'Cum desenăm gura unui chip trist?', var: ['cu colțurile în jos', 'cu colțurile în sus', 'rotundă'], corect: 'cu colțurile în jos', bine: 'Bravo! Colțurile gurii coborâte arată tristețea.', rau: 'La un chip trist, colțurile gurii coboară.' } },
  { c: 'C', poza: 'bucuros', t: 'Mă uit în oglindă și fac pe rând fețe vesele și triste!' },
  { c: 'B', poza: 'bucuros', t: 'Așa lucrează și artiștii: își studiază chipul în oglindă. Este un exercițiu foarte bun.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce am învățat despre culori ne ajută și aici. Autoportretul fericit îl pictăm cu culori calde și deschise. Fundalul poate fi galben, ca soarele.', s: { obiecte: [{ k: 'fericit', e: '😄', x: 312, y: 150, m: 120 }, { k: 'soare', e: '🌞', x: 470, y: 90, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Autoportretul trist îl pictăm cu culori reci și mai închise: albastru, violet, gri. Liniile pot coborî, ca niște picături de ploaie.', s: { obiecte: [{ k: 'trist', e: '😢', x: 312, y: 150, m: 120 }, { k: 'ploaie', e: '🌧️', x: 470, y: 90, m: 70 }] } },
  { c: 'B', q: { text: 'Ce culori alegem pentru chipul fericit?', var: ['calde și deschise', 'reci și închise'], corect: 'calde și deschise', bine: 'Corect! Culorile calde și deschise arată bucuria.', rau: 'Bucuria o arătăm cu culori calde și deschise, ca soarele.' } },
  { c: 'C', poza: 'gandeste', t: 'E rău să simt tristețe uneori?' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! Toți simțim și bucurie, și tristețe. E bine să le recunoaștem și să vorbim despre ele cu cei dragi.', s: { obiecte: EMOTII } },
  { c: 'B', q: { text: 'Cum se numește portretul pe care artistul și-l face privindu-se pe sine?', var: ['autoportret', 'peisaj', 'colaj'], corect: 'autoportret', bine: 'Bravo! Autoportretul este chipul artistului, desenat de el însuși.', rau: 'Portretul pe care artistul și-l face singur se numește autoportret.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în autoportret ne desenăm privindu-ne în oglindă, iar gura, sprâncenele și culorile arată ce simțim.', s: { obiecte: [], card: { titlu: '⭐ Chipul meu', randuri: ['Autoportretul: mă desenez privind în oglindă', 'Ochii: la jumătatea ovalului', 'Fericit: gura în sus, culori calde', 'Trist: gura în jos, culori reci'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Autoportretul este chipul artistului, desenat de el însuși. Bucuria: gura în sus, culori calde. Tristețea: gura în jos, culori reci.' });
  return [
    e('Desenul în care artistul se desenează pe sine se numește...', null, 'autoportret', ['peisaj', 'natură statică']),
    e('😄 La un chip fericit, colțurile gurii sunt...', 'La un chip fericit, cum sunt colțurile gurii?', 'în sus', ['în jos', 'drepte']),
    e('😮 Gura rotundă și sprâncenele ridicate arată...', 'Ce arată gura rotundă și sprâncenele ridicate?', 'mirarea', ['supărarea', 'somnul']),
    e('Pentru un chip trist alegem culori...', null, 'reci și închise', ['calde și deschise']),
    e('Ochii îi desenăm pe la jumătatea...', null, 'capului', ['gâtului', 'foii de jos']),
    e('Ca să ne vedem chipul când îl desenăm, folosim...', null, 'o oglindă', ['o lupă', 'o rolă']),
  ];
}
