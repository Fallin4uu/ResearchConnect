import { randomBytes, scrypt, timingSafeEqual } from 'crypto';
import { promisify } from 'util';
import express from 'express';
import User from '../models/User.js';

const scryptAsync = promisify(scrypt);

// Passwords are stored as "salt:hash", never as plain text
async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${(await scryptAsync(password, salt, 64)).toString('hex')}`;
}

async function passwordMatches(password, stored) {
  const [salt, hash] = stored.split(':');
  return timingSafeEqual(Buffer.from(hash, 'hex'), await scryptAsync(password, salt, 64));
}

// Only plain text is accepted, because MongoDB would treat an object as a query
const text = (value) => (typeof value === 'string' ? value.trim() : '');

/** Register and login routes for one role: 'user', 'researcher' or 'investor'. */
export default function authRoutes(role) {
  const router = express.Router();

  router.post('/register', async (req, res) => {
    const name = text(req.body?.name);
    const email = text(req.body?.email).toLowerCase();
    const password = text(req.body?.password);
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter your name and a valid email address.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Please use a password with at least 8 characters.' });
    }
    try {
      await User.create({ name, email, password: await hashPassword(password), role });
      res.status(201).json({ message: 'Registration successful' });
    } catch (err) {
      if (err.code === 11000) {
        return res.status(409).json({ error: 'An account with this email already exists.' });
      }
      console.error(err);
      res.status(500).json({ error: 'Something went wrong. Is MongoDB running?' });
    }
  });

  router.post('/login', async (req, res) => {
    try {
      const user = await User.findOne({ email: text(req.body?.email).toLowerCase(), role });
      if (!user || !(await passwordMatches(text(req.body?.password), user.password))) {
        return res.status(401).json({ error: 'Wrong email or password.' });
      }
      res.json({ user: { name: user.name, email: user.email, role: user.role } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Something went wrong. Is MongoDB running?' });
    }
  });

  return router;
}
