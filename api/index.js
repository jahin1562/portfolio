const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.static(path.join(__dirname, '../public')));

const ADMIN_USER = process.env.ADMIN_USER || 'jahin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'jahin';
const DB_PATH = path.join(__dirname, '../data/db.json');
const TMP_DB_PATH = '/tmp/jahin_portfolio_db.json';

function readDB() {
  try {
    if (fs.existsSync(TMP_DB_PATH)) {
      return JSON.parse(fs.readFileSync(TMP_DB_PATH, 'utf8'));
    }
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, 'utf8');
      try { fs.writeFileSync(TMP_DB_PATH, raw); } catch (e) {}
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('DB Read Error:', err);
  }
  return { profile: {}, about: {}, cv: {}, research: [], brands: [], skills: [], items: [], reviews: [], messages: [], challengePlayers: [] };
}

function writeDB(data) {
  const jsonStr = JSON.stringify(data, null, 2);
  try {
    fs.writeFileSync(DB_PATH, jsonStr, 'utf8');
  } catch (e) {
    // On Vercel serverless, filesystem outside /tmp is read-only
  }
  try {
    fs.writeFileSync(TMP_DB_PATH, jsonStr, 'utf8');
  } catch (e) {}
}

function verifyAdmin(req, res, next) {
  const token = req.headers['authorization'];
  const expected = 'Bearer ' + Buffer.from(`${ADMIN_USER}:${ADMIN_PASS}`).toString('base64');
  if (token === expected) {
    return next();
  }
  return res.status(401).json({ success: false, message: 'Unauthorized admin access' });
}

async function sendEmailNotification(subject, htmlBody, replyTo = null) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('[Email Skipped - Configure SMTP_USER & SMTP_PASS in .env]', subject);
    return false;
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: `"Jahin Portfolio" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
      replyTo: replyTo || process.env.SMTP_USER,
      subject,
      html: htmlBody
    });
    return true;
  } catch (err) {
    console.error('Email Send Error:', err.message);
    return false;
  }
}

// Public: Get full portfolio data
app.get('/api/portfolio', (req, res) => {
  const db = readDB();
  const { messages, challengePlayers, ...publicData } = db;
  res.json({ success: true, data: publicData });
});

// Admin Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = Buffer.from(`${ADMIN_USER}:${ADMIN_PASS}`).toString('base64');
    return res.json({ success: true, token, user: ADMIN_USER });
  }
  return res.status(401).json({ success: false, message: 'Invalid username or password!' });
});

// Admin: Get all data including messages & challenge leads
app.get('/api/admin/all', verifyAdmin, (req, res) => {
  const db = readDB();
  res.json({ success: true, data: db });
});

// Admin: Update full DB or specific section
app.put('/api/admin/update', verifyAdmin, (req, res) => {
  const db = readDB();
  const updates = req.body || {};
  const merged = { ...db, ...updates };
  writeDB(merged);
  res.json({ success: true, message: 'Portfolio data updated successfully!', data: merged });
});

// Public: Contact Form Submission + Instant Email Notification
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, service, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
  }
  const db = readDB();
  const entry = {
    id: 'msg-' + Date.now(),
    name,
    email,
    phone: phone || '',
    service: service || 'General Inquiry',
    subject: subject || 'New Portfolio Message',
    message,
    status: 'Unread',
    createdAt: new Date().toISOString()
  };
  db.messages = [entry, ...(db.messages || [])];
  writeDB(db);

  await sendEmailNotification(
    `New Portfolio Inquiry from ${name}`,
    `<div style="font-family:Arial,sans-serif;padding:20px;background:#0f172a;color:#f8fafc;border-radius:12px;">
      <h2 style="color:#818cf8;">New Contact Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
      <p><strong>Service:</strong> ${service || 'General'}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    </div>`,
    email
  );

  res.json({ success: true, message: 'Message received! saved to admin panel & email notified.' });
});

// Admin: Reply to contact message via email
app.post('/api/admin/reply-message', verifyAdmin, async (req, res) => {
  const { toEmail, toName, subject, replyText, messageId } = req.body || {};
  if (!toEmail || !replyText) {
    return res.status(400).json({ success: false, message: 'Recipient email and reply text required.' });
  }
  const db = readDB();
  if (messageId && db.messages) {
    db.messages = db.messages.map(m => m.id === messageId ? { ...m, status: 'Replied', replyText } : m);
    writeDB(db);
  }
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT || 587),
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      await transporter.sendMail({
        from: `"Hasin Anjum Jahin" <${process.env.SMTP_USER}>`,
        to: toEmail,
        subject: subject || `Re: Your Inquiry - Hasin Anjum Jahin`,
        html: `<p>Hi ${toName || 'there'},</p><p>${replyText.replace(/\n/g, '<br/>')}</p><br/><p>Best regards,<br/><strong>Hasin Anjum Jahin</strong></p>`
      });
    } catch (e) {
      return res.json({ success: true, message: 'Marked replied (SMTP not configured on server).' });
    }
  }
  res.json({ success: true, message: 'Reply processed successfully!' });
});

// Public: Challenge Game Player Lead & Score Submission
app.post('/api/challenge', async (req, res) => {
  const { name, phone, email, score, moves, timeTaken } = req.body || {};
  if (!name || !phone || !email) {
    return res.status(400).json({ success: false, message: 'Name, phone, and email are required to start or submit.' });
  }
  const db = readDB();
  const existingIdx = (db.challengePlayers || []).findIndex(p => p.email === email && p.phone === phone);
  const playerRecord = {
    id: existingIdx >= 0 ? db.challengePlayers[existingIdx].id : 'ply-' + Date.now(),
    name,
    phone,
    email,
    score: score !== undefined ? Number(score) : (existingIdx >= 0 ? db.challengePlayers[existingIdx].score : 0),
    moves: moves !== undefined ? Number(moves) : (existingIdx >= 0 ? db.challengePlayers[existingIdx].moves : 0),
    timeTaken: timeTaken || (existingIdx >= 0 ? db.challengePlayers[existingIdx].timeTaken : 'In Progress'),
    updatedAt: new Date().toISOString()
  };

  if (existingIdx >= 0) {
    db.challengePlayers[existingIdx] = playerRecord;
  } else {
    db.challengePlayers = [playerRecord, ...(db.challengePlayers || [])];
  }
  writeDB(db);

  res.json({ success: true, player: playerRecord });
});

// Public: Leaderboard top players
app.get('/api/challenge/leaderboard', (req, res) => {
  const db = readDB();
  const list = (db.challengePlayers || [])
    .filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(p => ({ name: p.name, score: p.score, moves: p.moves, timeTaken: p.timeTaken }));
  res.json({ success: true, leaderboard: list });
});

module.exports = app;
