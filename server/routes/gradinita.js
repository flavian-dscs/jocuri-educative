'use strict';
// 🧸 Portalul grădiniței (director și educatoare): un produs separat de școală, cu pagina lui (/gradinita) și rutele lui.
// Grădinița e o organizație cu type = 'gradinita'. Tabelele ei sunt separate (server/gradinita.js); nimic din școală
// (clase, calificative, rapoarte, ligi) nu le folosește.
const express = require('express');
const { HttpError, requireUser } = require('../auth');
const Produse = require('../produse');
const G = require('../gradinita');

const router = express.Router();
router.use(requireUser);

/** Grădinițele utilizatorului și dacă produsul e deschis pentru el (pornit, sau o grădiniță demo, sau administratorul). */
router.get('/eu', (req, res) => {
  const pornit = Produse.pornit('gradinita');
  const gradinite = G.gradiniteleMele(req.user).map((o) => ({ ...o, deschisa: pornit || !!o.demo || !!req.user.is_superadmin }));
  res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email, is_superadmin: !!req.user.is_superadmin, acord: !!req.user.acord_la }, pornit, gradinite });
});

/** Orice rută de mai jos: grădinița trebuie să fie a utilizatorului și deschisă. */
router.param('orgId', (req, _res, next, id) => {
  req.gradinita = G.accesGradinita(req.user, Number(id));
  if (!Produse.pornit('gradinita') && !req.gradinita.demo && !req.user.is_superadmin) throw new HttpError(403, 'Portalul grădiniței nu este deschis încă.');
  next();
});

module.exports = router;
