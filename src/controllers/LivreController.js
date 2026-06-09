const Emprunt = require('../models/Emprunt');

exports.getEmpruntsByLivre = async (req, res) => {

    try {

        const emprunts = await Emprunt.find({
            numLiv: req.params.code
        });

        res.status(200).json(emprunts);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};