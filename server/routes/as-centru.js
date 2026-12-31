'use strict';
// 🎒 Rutele after-school-ului pentru 🚶 tura de preluare de la școli, 📒 temele de la învățătoare, 📈 raportul lunar
// și 🎓 cluburile (routes/as-cluburi.js).
// Se pun în ruterul centrului (routes/gradinita.js, faRuter('after_school')): partea familiei (fără cont, cu linkul ei)
// înainte de requireUser, partea personalului după (grădinița și after-school-ul păstrează aceleași verificări).
const { HttpError } = require('../auth');
const { log } = require('../db');
const G = require('../gradinita');
const T = require('../as-tura');
const SC = require('../as-scoala');
const RL = require('../as-raport-luna');
const KC = require('./as-cluburi'); // 🎓 cluburile (kiturile pe săptămâni)
const TB = require('./as-tabara'); // ☀️ tabăra și programul de vacanță

/** Pagina familiei: orele de preluare, legătura cu școala (temele de la învățătoare) și rapoartele lunare. */
function familie(router, copilParinte) {
  router.get('/p/:cod/as', (req, res) => {
    const c = copilParinte(req);
    res.json({ tura: T.pentruParinte(c), scoala: SC.pentruParinte(c), lunar: RL.pentruParinte(c), cluburi: KC.pentruParinte(c), tabara: TB.pentruParinte(c) });
  });
  router.post('/p/:cod/scoala', (req, res) => { // întâi { elev } (doar verifică al cui e linkul), apoi { scoala } (legat)
    const x = SC.leaga(copilParinte(req), req.body || {});
    res.json(req.body?.doar_verifica ? x : { scoala: x });
  });
  router.delete('/p/:cod/scoala', (req, res) => res.json({ scoala: SC.dezleaga(copilParinte(req)) }));
  router.post('/p/:cod/lunar/:id/citit', (req, res) => res.json({ lunar: RL.citit(copilParinte(req), req.params.id) }));
  TB.familie(router, copilParinte); // ☀️ înscrierea la tabără, pe săptămâni
}

/** Personalul (după requireUser și router.param('orgId')). */
function personal(router) {
  // 🚶 tura de azi
  router.get('/:orgId/tura', (req, res) => res.json(T.tura(req.user, req.gradinita, req.query.zi)));
  router.put('/:orgId/tura/copii/:cid', (req, res) => res.json(T.bifeaza(req.user, req.gradinita, req.params.cid, req.body || {})));
  router.post('/:orgId/tura/sosit', (req, res) => res.json(T.auSosit(req.user, req.gradinita, req.body || {})));
  router.put('/:orgId/tura/animator', (req, res) => res.json(T.alegeOm(req.user, req.gradinita, req.body || {})));
  router.post('/:orgId/tura/ca-saptamana-trecuta', (req, res) => res.json(T.caSaptamanaTrecuta(req.user, req.gradinita, req.body || {})));
  // 🗓️ școlile și orele de preluare (administratorul și recepția)
  router.get('/:orgId/tura/orar', (req, res) => res.json(T.orar(req.user, req.gradinita)));
  router.put('/:orgId/tura/orar/:cid', (req, res) => res.json({ copil: T.salveazaOrar(req.user, req.gradinita, req.params.cid, req.body || {}) }));
  router.post('/:orgId/tura/scoli', (req, res) => res.status(201).json({ scoli: T.adaugaScoala(req.gradinita, req.body || {}) }));
  router.post('/:orgId/tura/scoli/din-copii', (req, res) => res.json(T.scoliDinCopii(req.user, req.gradinita)));
  router.put('/:orgId/tura/scoli/:id', (req, res) => res.json({ scoli: T.redenumesteScoala(req.gradinita, req.params.id, req.body || {}) }));
  router.delete('/:orgId/tura/scoli/:id', (req, res) => res.json({ scoli: T.stergeScoala(req.gradinita, req.params.id) }));

  // 🎲 o rundă a jocului de după teme (doar câte runde, pentru raportul lunar; fără scoruri)
  router.post('/:orgId/grupe/:gid/joc/runda', (req, res) => {
    if (!['director', 'secretariat', 'profesor'].includes(req.gradinita.role)) throw new HttpError(403, 'Jocul îl pornesc animatorii.');
    res.json(RL.rundaJoc(G.grupa(req.user, req.gradinita, req.params.gid)));
  });
  // 📈 raportul lunar
  const grupa = (req) => G.grupa(req.user, req.gradinita, req.params.gid);
  router.get('/:orgId/grupe/:gid/lunar', (req, res) => res.json(RL.lista(req.user, req.gradinita, grupa(req), req.query.luna)));
  router.put('/:orgId/grupe/:gid/lunar/:cid', (req, res) => {
    const r = RL.salveaza(req.user, req.gradinita, grupa(req), req.params.cid, req.body || {});
    if (req.body?.trimite) log(req.user.id, req.gradinita.id, 'raport lunar trimis familiei (after-school)', { copil: r.id });
    res.json({ copil: r });
  });
  router.post('/:orgId/grupe/:gid/lunar/trimite', (req, res) => res.json(RL.trimiteTuturor(req.user, req.gradinita, grupa(req), req.body || {})));
  KC.personal(router); // 🎓 cluburile
  TB.personal(router); // ☀️ tabăra și programul de vacanță

  // 📒 fără legătura familiei: 🔑 codul temei scris de animator și ✉️ „Invită învățătoarea” (P1-5 din analiza pieței)
  const animator = (g) => { if (!['director', 'secretariat', 'profesor'].includes(g.role)) throw new HttpError(403, 'Temele le notează animatorii.'); };
  router.get('/:orgId/tema-cod/:cod', (req, res) => { animator(req.gradinita); res.json(SC.temaDupaCod(req.params.cod)); });
  router.post('/:orgId/invita-invatatoarea', async (req, res) => {
    animator(req.gradinita);
    res.status(201).json(await require('../invitatii').invita(req, { ...(req.body || {}), centru: { id: req.gradinita.id, name: req.gradinita.name } }));
  });
}

module.exports = { familie, personal, cuTemeScoala: SC.cuTemeScoala, cuTura: T.cuTura };
