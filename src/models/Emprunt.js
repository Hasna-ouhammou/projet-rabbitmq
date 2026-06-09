const mongoose = require('mongoose');

const empruntSchema = new mongoose.Schema({
    NumEmprunt: Number,
    Cin: String,
    NumLivre: String,
    Date: { type: Date, default: Date.now }
});