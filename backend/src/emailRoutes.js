import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { categorizeEmail } from './aiCategorizer.js';
import { sendSlackNotification } from './slack.js';
import { triggerWebhook } from './webhook.js';

export function createEmailRoutes(db) {
  const router = express.Router();

  // Get all emails
  router.get('/', (req, res) => {
    const { folder, account, search } = req.query;
    let query = 'SELECT * FROM emails WHERE 1=1';
    const params = [];

    if (folder) {
      query += ' AND folder = ?';
      params.push(folder);
    }
    if (account) {
      query += ' AND account = ?';
      params.push(account);
    }
    if (search) {
      query += ' AND (subject LIKE ? OR body LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    db.all(query, params, (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });

  // Add a new email
  router.post('/', (req, res) => {
    const { sender, subject, body, account, folder } = req.body;
    const id = uuidv4();
    const category = categorizeEmail(subject, body);
    const date = new Date().toISOString();

    db.run(
      `INSERT INTO emails (id, sender, subject, body, category, account, folder, date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, sender, subject, body, category, account || 'Account1', folder || 'Inbox', date],
      async (err) => {
        if (err) return res.status(500).json({ error: err.message });

        const email = { id, sender, subject, body, category, account, folder, date };

        if (category === 'Interested') {
          await sendSlackNotification(email);
          await triggerWebhook(email);
        }

        res.status(201).json(email);
      }
    );
  });

  return router;
}
