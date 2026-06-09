const mongoose = require('mongoose');
const empruntSchema = new mongoose.Schema({
    NumLivre: string,
    Type: string,
    Titre: string,
    NbreExemplaires: number
});

const Livre = mongoose.model('Livre', empruntSchema);