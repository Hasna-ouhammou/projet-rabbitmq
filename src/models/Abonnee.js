const mongoose = require('mongoose');

const abonneeSchema = new mongoose.Schema({
    CIN: String,
    Nom: String,
    Prenom: String,
    Class: String
});

const Abonnee = mongoose.model('Abonnee', abonneeSchema);