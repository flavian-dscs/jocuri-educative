'use strict';
// 📓 Jurnalul de observații, 📋 Fișa de apreciere și 📝 Ciorna Raportului descriptiv: rutele, puse pe ruterul grădiniței
// (routes/gradinita.js, doar la grădiniță; nu la after-school). Accesul îl verifică server/gradinita-observatii.js:
// doar educatoarele grupei și directorul; părinții nu au nicio rută aici.
const { log } = require('../db');
const O = require('../gradinita-observatii');

module.exports = function ruteObservatii(router) {
  const grupa = (req) => O.grupaPentru(req.user, req.gradinita, req.params.gid);
  const b = (req) => req.body || {};

  // 📓 observațiile
  router.get('/:orgId/grupe/:gid/observatii', (req, res) => res.json(O.jurnal(req.user, req.gradinita, grupa(req), req.query)));
  router.get('/:orgId/grupe/:gid/observatii/goluri', (req, res) => res.json(O.goluri(grupa(req), req.query.perioada)));
  router.post('/:orgId/grupe/:gid/observatii', (req, res) => {
    const gr = grupa(req);
    const o = O.adauga(req.user, req.gradinita, gr, b(req));
    log(req.user.id, req.gradinita.id, 'grădiniță: observație notată', { grupa: gr.id, copii: o.copii.length });
    res.status(201).json({ observatie: o });
  });
  router.put('/:orgId/grupe/:gid/observatii/:id', (req, res) => res.json({ observatie: O.schimba(req.user, req.gradinita, grupa(req), req.params.id, b(req)) }));
  router.delete('/:orgId/grupe/:gid/observatii/:id', (req, res) => res.json(O.sterge(req.user, req.gradinita, grupa(req), req.params.id)));

  // 📋 fișa de apreciere
  router.get('/:orgId/grupe/:gid/fisa', (req, res) => res.json(O.fisaGrupa(req.user, req.gradinita, grupa(req), req.query.an)));
  router.get('/:orgId/grupe/:gid/fisa/tipar', (req, res) => res.json(O.fisaTipar(req.user, req.gradinita, grupa(req), req.query.an)));
  router.get('/:orgId/grupe/:gid/copii/:cid/fisa', (req, res) => res.json(O.fisaCopil(req.user, req.gradinita, grupa(req), req.params.cid, req.query.an)));
  router.put('/:orgId/grupe/:gid/copii/:cid/fisa/:moment', (req, res) => res.json(O.salveazaFisa(req.user, req.gradinita, grupa(req), req.params.cid, req.params.moment, b(req))));

  // 📝 ciorna Raportului descriptiv (grupa mare)
  router.get('/:orgId/grupe/:gid/raport', (req, res) => res.json(O.raportGrupa(req.user, req.gradinita, grupa(req), req.query.an)));
  router.get('/:orgId/grupe/:gid/copii/:cid/raport', (req, res) => res.json(O.raportCopil(req.user, req.gradinita, grupa(req), req.params.cid, req.query.an)));
  router.post('/:orgId/grupe/:gid/copii/:cid/raport/propunere', (req, res) => res.json(O.propunere(req.user, req.gradinita, grupa(req), req.params.cid, b(req))));
  router.put('/:orgId/grupe/:gid/copii/:cid/raport', (req, res) => {
    const gr = grupa(req);
    const r = O.salveazaRaport(req.user, req.gradinita, gr, req.params.cid, b(req));
    log(req.user.id, req.gradinita.id, 'grădiniță: ciorna raportului descriptiv salvată', { grupa: gr.id });
    res.json(r);
  });
  router.delete('/:orgId/grupe/:gid/copii/:cid/raport', (req, res) => res.json(O.stergeRaport(req.user, req.gradinita, grupa(req), req.params.cid, req.query.an)));
};
