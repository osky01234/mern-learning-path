import jwt from 'jsonwebtoken';
import { config } from '../config.js';

export const COOKIE_NAME = 'token';
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function signToken(userId) {
  // "sub" (subject) is the standard JWT field for "who this token is about"
  return jwt.sign({ sub: String(userId) }, config.jwtSecret, { expiresIn: '7d' });
}

export function verifyToken(token) {
  return jwt.verify(token, config.jwtSecret); // throws if the token is invalid or expired
}

const cookieOptions = () => ({
  httpOnly: true, // JavaScript in the browser can't read it, which protects against XSS stealing it
  sameSite: 'lax', // not sent on cross-site POSTs, which protects against CSRF
  secure: config.isProduction, // HTTPS only in production
  path: '/',
});

export function setAuthCookie(res, userId) {
  res.cookie(COOKIE_NAME, signToken(userId), { ...cookieOptions(), maxAge: SEVEN_DAYS_MS });
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions());
}
