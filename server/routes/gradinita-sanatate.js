'use strict';
// 🩹 Registrul incidentelor și 💊 medicamentele: rutele, puse pe ruterul grădiniței și al after-school-ului (routes/gradinita.js).
// Accesul îl verifică server/gradinita-sanatate.js: personalul doar educatoarele grupei și directorul; familia doar copilul ei.
const { log } = require('../db');
const SAN = require('../gradinita-sanatate');

/** Pagina familiei (fără cont, cu linkul copilului): cererile de medicamente și „✓ Am luat la cunoștință”. */
function familie(router, copilParinte, CE) {
  router.get('/p/:cod/sanatate', (req, res) => res.json(SAN.pentruFamilie(copilParinte(req))));
  router.post('/p/:cod/incidente/:id/vazut', (req, res) => res.json(SAN.confirma(copilParinte(req), req.params.id)));
  router.post('/p/:cod/medicamente', (req, res) => {
    const c = copilParinte(req);
    const r = SAN.cere(c, req.body || {});
    log(null, c.org_id, `${CE}: cerere de medicament de la familie`, { copil: c.id });
    res.status(201).json(r);
  });
  router.post('/p/:cod/medicamente/:id/opreste', (req, res) => res.json(SAN.opreste(copilParinte(req), req.params.id)));
}

/** Personalul (cu cont): fila grupei, registrul centrului, procesul-verbal. */
function personal(router, CE) {
  const grupa = (req) => SAN.grupaPentru(req.user, req.gradinita, req.params.gid);
  const b = (req) => req.body || {};
  // 🩹 incidentele
  router.get('/:orgId/grupe/:gid/incidente', (req, res) => res.json(SAN.listaGrupa(req.user, req.gradinita, grupa(req), req.query)));
  router.post('/:orgId/grupe/:gid/incidente', async (req, res) => {
    const gr = grupa(req);
    const i = await SAN.adauga(req.user, req.gradinita, gr, b(req));
    log(req.user.id, req.gradinita.id, `${CE}: incident notat`, { grupa: gr.id, copii: i.copii.length, grav: i.grav });
    res.status(201).json({ incident: i });
  });
  router.put('/:orgId/grupe/:gid/incidente/:id', async (req, res) => res.json({ incident: await SAN.schimba(req.user, req.gradinita, grupa(req), req.params.id, b(req)) }));
  router.get('/:orgId/incidente', (req, res) => res.json(SAN.registru(req.user, req.gradinita, req.query)));
  router.get('/:orgId/incidente/:id/proces-verbal', (req, res) => res.json(SAN.procesVerbal(req.user, req.gradinita, req.params.id)));
  router.put('/:orgId/incidente/:id/nota', (req, res) => res.json({ incident: SAN.nota(req.user, req.gradinita, req.params.id, b(req).nota) }));
  router.delete('/:orgId/incidente/:id', (req, res) => {
    const r = SAN.sterge(req.gradinita, req.params.id);
    log(req.user.id, req.gradinita.id, `${CE}: incident șters`, { id: Number(req.params.id) });
    res.json(r);
  });
  // 💊 medicamentele
  router.get('/:orgId/grupe/:gid/medicamente', (req, res) => res.json(SAN.medicamenteGrupa(req.user, req.gradinita, grupa(req))));
  router.post('/:orgId/grupe/:gid/medicamente/:id/doza', (req, res) => res.json(SAN.bifeaza(req.user, req.gradinita, grupa(req), req.params.id, b(req))));
  router.delete('/:orgId/grupe/:gid/medicamente/:id/doza/:ora', (req, res) => res.json(SAN.anuleazaBifa(req.user, req.gradinita, grupa(req), req.params.id, req.params.ora)));
  router.post('/:orgId/grupe/:gid/medicamente/:id/refuza', (req, res) => {
    const gr = grupa(req);
    const r = SAN.refuza(req.user, req.gradinita, gr, req.params.id, b(req));
    log(req.user.id, req.gradinita.id, `${CE}: cerere de medicament refuzată`, { grupa: gr.id });
    res.json(r);
  });
}

module.exports = { familie, personal };
