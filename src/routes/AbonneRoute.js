const express = require('express');

const router = express.Router();
const {getEmpruntsByAbonne}= require('../controllers/AbonneController');

router.get('/:cin/emprunts/',getEmpruntsByAbonne);

module.exports = router;