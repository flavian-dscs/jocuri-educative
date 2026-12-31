'use strict';
// ☀️ Rutele taberei și ale programului de vacanță (server/as-tabara.js). Se pun în ruterul after-school-ului prin
// routes/as-centru.js: familia (cu linkul ei) înainte de requireUser, personalul după.
const TB = require('../as-tabara');

function familie(router, copilParinte) {
  router.post('/p/:cod/tabara/:sid', (req, res) => res.status(201).json({ tabara: TB.inscrieFamilie(copilParinte(req), req.params.sid) }));
  router.delete('/p/:cod/tabara/:sid', (req, res) => res.json({ tabara: TB.renuntaFamilie(copilParinte(req), req.params.sid) }));
}

function personal(router) {
  const T = '/:orgId/tabara';
  router.get(T, (req, res) => res.json(TB.lista(req.user, req.gradinita)));
  router.post(T, (req, res) => res.status(201).json(TB.salveaza(req.user, req.gradinita, null, req.body || {})));
  router.get(`${T}/:id`, (req, res) => res.json(TB.detalii(req.user, req.gradinita, req.params.id)));
  router.put(`${T}/:id`, (req, res) => res.json(TB.salveaza(req.user, req.gradinita, req.params.id, req.body || {})));
  router.delete(`${T}/:id`, (req, res) => res.json(TB.scoate(req.user, req.gradinita, req.params.id)));
  router.post(`${T}/:id/saptamani`, (req, res) => res.status(201).json(TB.salveazaSapt(req.user, req.gradinita, req.params.id, null, req.body || {})));
  router.put(`${T}/:id/saptamani/:sid`, (req, res) => res.json(TB.salveazaSapt(req.user, req.gradinita, req.params.id, req.params.sid, req.body || {})));
  router.delete(`${T}/:id/saptamani/:sid`, (req, res) => res.json(TB.stergeSapt(req.user, req.gradinita, req.params.id, req.params.sid)));
  router.put(`${T}/:id/saptamani/:sid/activitati`, (req, res) => res.json(TB.activitatiZi(req.user, req.gradinita, req.params.id, req.params.sid, req.body || {})));
  router.post(`${T}/:id/saptamani/:sid/completeaza`, (req, res) => res.json(TB.completeaza(req.user, req.gradinita, req.params.id, req.params.sid)));
  router.post(`${T}/:id/saptamani/:sid/copii`, (req, res) => res.json(TB.inscrie(req.user, req.gradinita, req.params.id, req.params.sid, req.body || {})));
  router.delete(`${T}/:id/saptamani/:sid/copii/:cid`, (req, res) => res.json(TB.scoateDinSapt(req.user, req.gradinita, req.params.id, req.params.sid, req.params.cid)));
  router.get(`${T}/:id/saptamani/:sid/prezenta`, (req, res) => res.json(TB.prezenta(req.user, req.gradinita, req.params.id, req.params.sid, String(req.query.zi || ''))));
  router.put(`${T}/:id/saptamani/:sid/prezenta`, (req, res) => res.json(TB.noteazaPrezenta(req.user, req.gradinita, req.params.id, req.params.sid, req.body || {})));
}

module.exports = { familie, personal, pentruParinte: TB.pentruParinte };
