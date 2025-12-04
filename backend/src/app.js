const express = require('express');
const cors = require('cors');
const analyzeRoutes = require('./routes/analyzeRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', analyzeRoutes);

app.get('/', (req, res) => {
    res.send('Fake News Detector API is running');
});

module.exports = app;
