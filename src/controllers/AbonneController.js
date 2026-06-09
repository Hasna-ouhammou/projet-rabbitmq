const Emprunt = require('../models/Emprunt');

exports.getEmpruntsByAbonne = async (req, res) => {
    try {

        const emprunts = await Emprunt.find({
            cin: req.params.cin
        });

        res.status(200).json(emprunts);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};