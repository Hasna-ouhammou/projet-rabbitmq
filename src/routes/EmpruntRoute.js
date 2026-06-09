const express = require('express');

const router = express.Router();
const empruntCtr= require('../controllers/EmpruntController');

router.get('/', empruntCtr.getAllEmprunts);
router.get('/:num', empruntCtr.getEmpruntByNum);
router.post('/', empruntCtr.createEmprunt);
router.put('/:num', empruntCtr.updateEmprunt);
router.delete('/:num', empruntCtr.deleteEmprunt);

module.exports = router;