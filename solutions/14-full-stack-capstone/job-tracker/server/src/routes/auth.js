import { Router } from 'express';
import { User } from '../models/User.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { setAuthCookie, clearAuthCookie } from '../utils/auth.js';
import { HttpError } from '../utils/HttpError.js';

const router = Router();

// POST /api/auth/register  { name, email, password }
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};

  // Pick ONLY the fields we expect. Mongoose validates them (and hashes the password).
  const existing = await User.findOne({ email: String(email ?? '').toLowerCase().trim() });
  if (existing) throw new HttpError(409, 'An account with that email already exists');

  const user = await User.create({ name, email, password });
  setAuthCookie(res, user._id);
  res.status(201).json({ user });
});

// POST /api/auth/login  { email, password }
router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new HttpError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

  // Same message whether the email or the password is wrong, so attackers can't
  // find out which emails have accounts.
  if (!user || !(await user.comparePassword(password))) {
    throw new HttpError(401, 'Invalid email or password');
  }

  setAuthCookie(res, user._id);
  res.json({ user });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  clearAuthCookie(res);
  res.status(204).end();
});

// GET /api/auth/me  → who am I? (used by React on page load)
router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

export default router;
