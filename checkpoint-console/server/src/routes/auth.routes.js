import { Router } from 'express';
import crypto from 'node:crypto';
import { tokens } from '../data/store.js';

const router = Router();

router.post('/', (req, res) => {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || !username.trim() ||
      typeof password !== 'string' || !password) {
    return res.status(400).json({ error: 'username and password are required' });
  }

  const token = crypto.randomUUID();
  const operator = {
    id: crypto.randomUUID(),
    name: username.trim(),
    role: 'operator',
  };

  tokens.set(token, operator);
  res.json({ token, operator });
});

export default router;