const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());

const data = require('./data.json');

app.get('/api/user', (req, res) => {
  res.json(data);
});

app.get('/api/leaderboard', (req, res) => {
  res.json(data.leaderboard);
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
