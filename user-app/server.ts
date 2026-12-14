import express from 'express';
import {
  addUser,
  listUsers,
  findUser,
  deleteUser,
  updateEmail,
} from './store.ts';

const app = express();
app.use(express.json());

addUser('Asha', 'asha@site.com');
addUser('Ben', 'ben@site.com');

app.get('/', (req, res) => {
  res.send('Hello from my first API');
});

app.get('/users', (req, res) => {
  res.json(listUsers());
});

app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = findUser(id);

  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  res.json(user);
});

app.post('/users', (req, res) => {
  const { name, email } = req.body;
  const user = addUser(name, email);

  if (!user) {
    res.status(400).json({ error: 'Invalid name or email' });
    return;
  }

  res.status(201).json(user);
});

app.delete('/users/:id', (req, res) => {
  const id = Number(req.params.id);

  const deleted = deleteUser(id); // call your deleteUser function

  if (!deleted) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  res.status(204).send();
});

app.patch('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const { email } = req.body;

  if (typeof email !== 'string' || !email.includes('@')) {
    res.status(400).json({ error: 'Invalid email' });
    return;
  }

  if (!updateEmail(id, email)) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  res.json(findUser(id));
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
