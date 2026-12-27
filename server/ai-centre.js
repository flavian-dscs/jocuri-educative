'use strict';
// ✨ Textele scrise cu AI pentru centre (grădinițe, after-school): raportul de seară pentru părinți.
// Flavian, 27.12.2026: „folosim cel mai ieftin model pe care îl recomanzi, nu avem nevoie de putere mare”.
// Modelul se poate schimba pe Render cu CENTRE_AI_MODEL, fără cod. Școala are modelul ei (RAPORT_ZILNIC_MODEL).
// Rezultatul e doar o propunere: omul îl citește, îl schimbă și abia apoi îl trimite.
const { HttpError } = require('./auth');

const MODEL = process.env.CENTRE_AI_MODEL || 'claude-haiku-5-5';
const LIMITA_ZI = Number(process.env.CENTRE_AI_LIMITA || 150); // propuneri pe om pe zi (o grupă are ~25 de copii)

let clientCurent = null;
/** Pentru teste: înlocuiește clientul Anthropic cu unul fals. */
function setClient(c) { clientCurent = c; }
function client() {
  if (clientCurent) return clientCurent;
  return require('./ai').client();
}
const disponibil = () => Boolean(client());

const folosire = new Map();
function limita(userId, zi) {
  for (const k of folosire.keys()) if (!k.startsWith(zi)) folosire.delete(k);
  const k = `${zi}|${userId}`;
  if ((folosire.get(k) || 0) >= LIMITA_ZI) throw new HttpError(429, `Ați folosit azi toate cele ${LIMITA_ZI} propuneri scrise automat. Mai încercați mâine.`);
  folosire.set(k, (folosire.get(k) || 0) + 1);
}

/** O cerere cu răspuns JSON după schemă. Erorile devin mesaje pe înțelesul omului. */
async function cere({ system, user, schema, maxTokens = 1500 }) {
  const cl = client();
  if (!cl) throw new HttpError(503, 'Scrierea automată nu este pornită pe acest server.');
  const Anthropic = require('@anthropic-ai/sdk');
  let r;
  try {
    r = await cl.messages.create({
      model: MODEL,
      max_tokens: maxTokens,
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
      system,
      messages: [{ role: 'user', content: user }],
    });
  } catch (ex) {
    if (Anthropic.AuthenticationError && (ex instanceof Anthropic.AuthenticationError || ex instanceof Anthropic.PermissionDeniedError)) {
      console.error('Textele centrelor: cheia ANTHROPIC_API_KEY nu este validă.', ex.message);
      throw new HttpError(503, 'Scrierea automată nu funcționează acum. Anunțați administratorul.');
    }
    if (Anthropic.APIConnectionError && ex instanceof Anthropic.APIConnectionError) throw new HttpError(503, 'Nu ne-am putut conecta la serviciul de scriere automată. Mai încercați o dată.');
    if (Anthropic.APIError && ex instanceof Anthropic.APIError) {
      console.error('Textele centrelor: eroare de la Anthropic', ex.status, ex.message);
      throw new HttpError(503, 'Serviciul de scriere automată nu a răspuns acum. Mai încercați o dată peste un minut.');
    }
    throw ex;
  }
  if (r.stop_reason === 'refusal') throw new HttpError(422, 'Textul nu a putut fi scris automat. Scrieți-l dumneavoastră sau schimbați notițele.');
  if (r.stop_reason === 'max_tokens' || r.stop_reason === 'schema_enforcement_failed') throw new HttpError(502, 'Propunerea nu a ieșit bine. Mai încercați o dată.');
  try {
    return JSON.parse(r.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
  } catch {
    throw new HttpError(502, 'Propunerea nu a ieșit bine. Mai încercați o dată.');
  }
}

const scapa = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/**
 * Scoate numele înainte ca textul să plece la AI: numele copilului devin «COPILUL», ale celorlalți copii „un coleg”.
 * `copil` = { prenume, nume }; `altii` = ceilalți copii ai grupei.
 */
function faraNume(text, copil, altii) {
  let t = String(text || '');
  const cuv = (l) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${l.map(scapa).join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  const ale = [copil.prenume, copil.nume].filter((x) => x && x.length > 1);
  const intregi = altii.filter((c) => c.prenume && c.nume && c.prenume.toLowerCase() !== String(copil.prenume || '').toLowerCase())
    .flatMap((c) => [[c.prenume, c.nume], [c.nume, c.prenume]]).map((p) => p.map(scapa).join('\\s+'));
  if (intregi.length) t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}])(?:${intregi.join('|')})(?![\\p{L}\\p{N}])`, 'giu'), 'un coleg');
  if (ale.length) t = t.replace(new RegExp(`${cuv(ale).source}(?:\\s+${cuv(ale).source})?`, 'giu'), '«COPILUL»');
  const nume = [...new Set(altii.flatMap((c) => [c.prenume, c.nume]).filter((x) => x && x.length > 2 && !ale.some((a) => a.toLowerCase() === x.toLowerCase())))];
  if (nume.length) t = t.replace(new RegExp(`${cuv(nume).source}(?:\\s+${cuv(nume).source})?`, 'giu'), 'un coleg');
  return t;
}
/** Pune la loc prenumele copilului în textul venit de la AI. */
const cuNume = (t, prenume, max = 1500) => String(t || '').replace(/«\s*COPILUL\s*»|\bCOPILUL\b/g, prenume).trim().slice(0, max);

module.exports = { MODEL, setClient, client, disponibil, limita, cere, faraNume, cuNume };
