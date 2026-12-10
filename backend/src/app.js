
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/v1/auth', require('./routes/authRoutes'));

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Bienvenue dans KABAKA API !',
  });
});

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'KABAKA API fonctionne correctement.',
  });
});

module.exports = app;
