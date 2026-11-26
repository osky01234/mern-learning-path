import { Router } from 'express';
import mongoose from 'mongoose';
import { Application, STATUSES } from '../models/Application.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { HttpError } from '../utils/HttpError.js';

const router = Router();

// Every route below requires a logged-in user
router.use(requireAuth);

const EDITABLE_FIELDS = ['company', 'position', 'status', 'location', 'url', 'salary', 'notes', 'appliedAt'];
const SORT_OPTIONS = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  company: { company: 1 },
  applied: { appliedAt: -1, createdAt: -1 },
};

// Only copy the fields a user is allowed to set (never `user`, `_id`, timestamps...)
function pickEditable(body = {}) {
  const result = {};
  for (const field of EDITABLE_FIELDS) {
    if (body[field] !== undefined) result[field] = body[field];
  }
  return result;
}

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Finds an application by id, but ONLY if it belongs to the logged-in user.
// Someone else's application gives the same 404 as one that doesn't exist.
async function findOwned(req) {
  if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(404, 'Application not found');
  const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
  if (!application) throw new HttpError(404, 'Application not found');
  return application;
}

// GET /api/applications?status=applied&search=acme&sort=newest
router.get('/', async (req, res) => {
  const { status, search, sort } = req.query;
  const filter = { user: req.user._id };

  if (STATUSES.includes(status)) filter.status = status;
  if (typeof search === 'string' && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ company: regex }, { position: regex }, { location: regex }];
  }

  const applications = await Application.find(filter).sort(SORT_OPTIONS[sort] ?? SORT_OPTIONS.newest);
  res.json({ applications });
});

// GET /api/applications/stats → { total, byStatus: { wishlist: 2, applied: 5, ... } }
router.get('/stats', async (req, res) => {
  const groups = await Application.aggregate([
    { $match: { user: req.user._id } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  for (const group of groups) byStatus[group._id] = group.count;
  const total = Object.values(byStatus).reduce((sum, n) => sum + n, 0);

  res.json({ total, byStatus });
});

// GET /api/applications/:id
router.get('/:id', async (req, res) => {
  res.json({ application: await findOwned(req) });
});

// POST /api/applications
router.post('/', async (req, res) => {
  const application = await Application.create({ ...pickEditable(req.body), user: req.user._id });
  res.status(201).json({ application });
});

// PATCH /api/applications/:id
router.patch('/:id', async (req, res) => {
  const application = await findOwned(req);
  Object.assign(application, pickEditable(req.body));
  await application.save(); // runs validation
  res.json({ application });
});

// DELETE /api/applications/:id
router.delete('/:id', async (req, res) => {
  const application = await findOwned(req);
  await application.deleteOne();
  res.status(204).end();
});

export default router;
