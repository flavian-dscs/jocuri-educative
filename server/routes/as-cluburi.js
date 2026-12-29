'use strict';
// 🎓 Rutele cluburilor after-school-ului (kiturile pe săptămâni: server/as-cluburi.js). Se pun în ruterul centrului, prin
// routes/as-centru.js: personalul după requireUser (doar administratorul și animatorii), familia în răspunsul paginii ei.
const KC = require('../as-cluburi');

function personal(router) {
  router.get('/:orgId/kituri', (req, res) => res.json(KC.lista(req.user, req.gradinita)));
  router.get('/:orgId/kituri/fise/:kit', (req, res) => res.json(KC.fise(req.gradinita, req.params.kit)));
  router.post('/:orgId/kituri', (req, res) => { const id = KC.porneste(req.user, req.gradinita, req.body || {}); res.status(201).json({ id, ...KC.detalii(req.user, req.gradinita, id) }); });
  router.get('/:orgId/kituri/:id', (req, res) => res.json(KC.detalii(req.user, req.gradinita, req.params.id)));
  router.put('/:orgId/kituri/:id/sedinte/:nr', (req, res) => res.json(KC.bifeaza(req.user, req.gradinita, req.params.id, req.params.nr, req.body || {})));
  router.post('/:orgId/kituri/:id/sedinte/:nr/mesaj', (req, res) => res.json(KC.trimiteMesaj(req.user, req.gradinita, req.params.id, req.params.nr, req.body || {})));
  router.get('/:orgId/kituri/:id/diploma', (req, res) => res.json(KC.diploma(req.user, req.gradinita, req.params.id)));
  router.delete('/:orgId/kituri/:id', (req, res) => res.json(KC.opreste(req.user, req.gradinita, req.params.id)));
}

module.exports = { personal, pentruParinte: KC.pentruParinte };
