import { Router } from 'express';
import { requireToken } from '../middleware/auth.js';
import { status } from '../data/store.js';

const router = Router();
const TRAFFIC_LEVELS = ['low', 'medium', 'high'];

router.get('/', requireToken, (req, res) => {
  status.trafficLevel = TRAFFIC_LEVELS[Math.floor(Math.random() * TRAFFIC_LEVELS.length)];
  status.lastUpdated = new Date().toISOString();

  res.json(status);
});

export default router;