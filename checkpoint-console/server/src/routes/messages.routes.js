import { Router } from 'express';
import crypto from 'node:crypto';
import { requireToken } from '../middleware/auth.js';
import { messages } from '../data/store.js';

const router = Router();

router.get('/', requireToken, (req, res) => {
  res.json(messages);
});

router.post('/', requireToken, (req, res) => {
  const { text } = req.body || {};

  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'text is required' });
  }

  const message = {
    id: crypto.randomUUID(),
    text: text.trim(),
    from: req.operator.name,
    createdAt: new Date().toISOString(),
  };

  messages.unshift(message);
  res.status(201).json(message);
});

export default router;