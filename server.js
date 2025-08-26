import express from 'express';
import path from 'path';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';

import userRoutes from './routes/userRoutes.js';
import researcherRoutes from './routes/researcherRoutes.js';
import investorRoutes from './routes/investorRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/researchconnect';
mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Page Routes
app.get(['/', '/home'], (req, res) => res.render('home', { page: 'home' }));
app.get('/registration', (req, res) => res.render('registration', { page: 'registration' }));
app.get('/research', (req, res) => res.render('research', { page: 'research' }));
app.get('/testimonials', (req, res) => res.render('testimonials', { page: 'testimonials' }));
app.get('/news-contact', (req, res) => res.render('news-contact', { page: 'news-contact' }));

// Login & Register pages for different roles
app.get('/login/user', (req, res) => res.render('login_user', { page: 'login_user' }));
app.get('/login/researcher', (req, res) => res.render('login_researcher', { page: 'login_researcher' }));
app.get('/login/investor', (req, res) => res.render('login_investor', { page: 'login_investor' }));

app.get('/register/user', (req, res) => res.render('register_user', { page: 'register_user' }));
app.get('/register/researcher', (req, res) => res.render('register_researcher', { page: 'register_researcher' }));
app.get('/register/investor', (req, res) => res.render('register_investor', { page: 'register_investor' }));

// API Routes (To be created)
app.use('/api/users', userRoutes);
app.use('/api/researchers', researcherRoutes);
app.use('/api/investors', investorRoutes);

// 404 handler
app.use((req, res) => res.status(404).render('404'));

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
