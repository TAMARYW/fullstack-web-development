import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import statusRoutes from './routes/status.routes.js';
import messagesRoutes from './routes/messages.routes.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/login', authRoutes);
app.use('/api/status', statusRoutes);
app.use('/api/messages', messagesRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
