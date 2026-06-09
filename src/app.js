const express = require('express');

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27018/Epreuve')
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('Failed to connect to MongoDB', err));

const app = express();
app.use(express.json());

const livreRoutes = require('./routes/LivreRoutes');
const abonneeRoutes = require('./routes/AbonneRoute');
const empruntRoutes = require('./routes/EmpruntRoute');

app.use('/livres', livreRoutes);
app.use('/abonnes', abonneeRoutes);
app.use('/emprunts', empruntRoutes);


app.listen(9000, () => {
    console.log('Server is running on port 9000');
});
