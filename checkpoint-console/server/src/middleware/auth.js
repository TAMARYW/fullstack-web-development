import { tokens } from '../data/store.js';

export function requireToken(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');

  if (scheme !== 'Bearer' || !tokens.has(token)) {
    return res.status(401).json({ error: 'Missing or invalid token' });
  }

  req.operator = tokens.get(token);
  next();
}