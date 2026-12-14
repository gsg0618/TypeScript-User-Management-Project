import express from 'express';

const app = express();

app.get('/hello', (req, res) => {
  res.send('Hi there');
});

app.get('/number', (req, res) => {
  res.json({ answer: 42 });
});

app.get('/missing', (req, res) => {
  res.status(400).json({ error: 'Nothing here' });
});

app.listen(4000, () => {
  console.log('Mini server on port 4000');
});
