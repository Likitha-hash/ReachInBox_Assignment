import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { initDB } from './db.js';
import { createEmailRoutes } from './emailRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;

(async () => {
  const db = await initDB();

  app.use('/emails', createEmailRoutes(db));

  app.get('/', (req, res) => {
    res.send('🚀 ReachInBox Backend Running');
  });

  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
})();
