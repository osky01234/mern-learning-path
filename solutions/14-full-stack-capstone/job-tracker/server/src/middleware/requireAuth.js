import { User } from '../models/User.js';
import { COOKIE_NAME, verifyToken } from '../utils/auth.js';
import { HttpError } from '../utils/HttpError.js';

// Put this in front of any route that needs a logged-in user.
// On success, req.user is the logged-in user's document.
export async function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new HttpError(401, 'Please log in');

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new HttpError(401, 'Your session has expired. Please log in again.');
  }

  const user = await User.findById(payload.sub);
  if (!user) throw new HttpError(401, 'Please log in');

  req.user = user;
  next();
}
