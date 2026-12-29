// 🗓️ Pachetele de sezon în „📚 Ce exersăm azi?” (înainte de jocurile clasei): în fereastra unui pachet, sus apare
// „🌸 Pachetul de sezon: Mărțișorul” (o apăsare îl alege ca lecție a jocului); oricând, „🗓️ Pachete de sezon”
// deschide lista tuturor pachetelor (în fila „Tradiții românești”). Întrebările: public/js/sezon/scoala.js.
import { h } from '../ui.js';
import './pachete.js';
import './scoala.js';

const S = globalThis.SKOOL_SEZON;
const SC = globalThis.SKOOL_SEZON_SCOALA;

const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
/** O lecție de pachet de sezon (2-traditii-sezon-martisor)? */
export const eLectieSezon = (id) => !!S.dinLectie(id);

/**
 * Întrebările de scris pentru joc (jocuri:intrebari-profesor) și modul lor. Pachetele nu sunt în paginile jocurilor:
 * ajung ca întrebări legate de lecție (ca ale profesorilor). „Fără întrebările profesorilor” rămâne adevărat:
 * atunci trimitem doar întrebările pachetelor.
 */
export function pentruJoc(valori, profQuestions, grade) {
  const lectiiSezon = (valori.lectii || []).filter(eLectieSezon);
  if (!lectiiSezon.length) return { valori, items: profQuestions };
  const sezon = SC.caProfesor(lectiiSezon, grade);
  if (valori.profesor === 'fara') return { valori: { ...valori, profesor: 'amestecat' }, items: sezon };
  return { valori, items: [...profQuestions, ...sezon] };
}

/** Câte întrebări are pachetul la clasă. */
export const cate = (p, grade) => SC.pentru(p.id, grade).length;

/**
 * Cardul mic de deasupra lecțiilor. `alege(lectieId)`: pune pachetul ca lecție; `lista()`: arată toate pachetele;
 * `ales(lectieId)`: e deja ales?
 */
export function cardSezon({ grade, alege, lista, ales }) {
  if (grade == null) return null;
  const active = S.active(azi()).filter((p) => cate(p, grade));
  const el = h('div', { class: 'sezon-alegere' });
  const deseneaza = () => el.replaceChildren(
    ...active.map((p) => {
      const id = S.lectie(p, grade);
      const on = ales(id);
      return h('button', { type: 'button', class: `mod-opt sezon-activ ${on ? 'on' : ''}`, 'aria-pressed': String(on), style: `--sezon:${p.culoare}`, onclick: () => { alege(id); deseneaza(); } },
        h('b', {}, `${p.icon} Pachetul de sezon: ${p.nume}`),
        h('span', { class: 'muted small' }, on ? `✅ Ales pentru joc · ${cate(p, grade)} întrebări pentru clasa aceasta` : `${S.perioada(p)} · ${cate(p, grade)} întrebări pentru clasa aceasta. Apăsați ca să jucați cu ele.`));
    }),
    h('button', { type: 'button', class: 'btn btn-sm btn-ghost sezon-lista', onclick: lista }, '🗓️ Pachete de sezon'));
  deseneaza();
  if (!document.getElementById('stil-sezon-alegere')) {
    document.head.append(h('style', { id: 'stil-sezon-alegere' }, `
      .sezon-alegere { display: flex; flex-wrap: wrap; gap: .5rem; align-items: stretch; margin: .25rem 0 .5rem; }
      .sezon-alegere .sezon-activ { flex: 1 1 18rem; border-left: 6px solid var(--sezon, #e11d48); text-align: left; }
      .sezon-alegere .sezon-lista { align-self: center; }
    `));
  }
  return el;
}

/** Pachetele active azi care au întrebări pentru clasă, cu lecția lor (pentru Provocarea zilei). */
export const activeLaClasa = (grade) => (grade == null ? [] : S.active(azi()).filter((p) => cate(p, grade)).map((p) => ({ ...p, lectie: S.lectie(p, grade) })));
