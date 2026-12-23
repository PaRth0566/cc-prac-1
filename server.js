import express from 'express';

const app = express();
const users = [];

app.use(express.json());
app.use(express.static('dist'));

app.post('/api/register', (req, res) => {
  users.push(req.body);
  console.log('Saved:', req.body);
  res.json({ ok: true });
});

app.get('/api/users', (req, res) => res.json(users));

app.listen(5000, '0.0.0.0', () => console.log('Server running on port 5000'));
