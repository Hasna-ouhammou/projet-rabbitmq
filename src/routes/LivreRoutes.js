const express = require('express');

const router = express.Router();
const {getEmpruntsByLivre}= require('../controllers/livreController');

router.get('/:code/emprunts',getEmpruntsByLivre);

module.exports = router;