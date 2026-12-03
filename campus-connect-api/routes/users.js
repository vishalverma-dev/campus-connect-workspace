
import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

// GET /users
router.get('/', async (req, res) => {
  const result = await pool.query(
    'SELECT id, name, email FROM users ORDER BY id'
  );

  res.json(result.rows);
});

// GET /users/:id/rsvps
router.get('/:id/rsvps', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(404).json({ error: 'User not found' });
  }

  const result = await pool.query(
    `SELECT e.id, e.title, e.club, e.category,
            to_char(e.event_date, 'YYYY-MM-DD') AS date,
            e.seats
     FROM rsvps r
     JOIN events e ON e.id = r.event_id
     WHERE r.user_id = $1
     ORDER BY e.event_date`,
    [id]
  );

  res.json(result.rows);
});

export default router;
