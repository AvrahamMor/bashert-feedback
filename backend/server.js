const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');

const app = express();
app.use(cors());
app.use(express.json());

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

function loadServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (projectId && clientEmail && privateKey) {
    return {
      type: 'service_account',
      project_id: projectId,
      client_email: clientEmail,
      private_key: privateKey.replace(/\\n/g, '\n'),
    };
  }

  const keyPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (keyPath) {
    const resolved = path.isAbsolute(keyPath) ? keyPath : path.resolve(__dirname, keyPath);
    if (fs.existsSync(resolved)) {
      return JSON.parse(fs.readFileSync(resolved, 'utf8'));
    }
  }

  throw new Error(
    'Missing Firebase credentials. Set FIREBASE_SERVICE_ACCOUNT_JSON, or FIREBASE_PROJECT_ID + FIREBASE_CLIENT_EMAIL + FIREBASE_PRIVATE_KEY, or FIREBASE_SERVICE_ACCOUNT_PATH.'
  );
}

admin.initializeApp({
  credential: admin.credential.cert(loadServiceAccount()),
});

const db = admin.firestore();
const FEEDBACKS_COLLECTION = 'feedbacks';

function isValidAdminPassword(candidate) {
  if (!ADMIN_PASSWORD || typeof candidate !== 'string') {
    return false;
  }
  const expectedBuf = Buffer.from(ADMIN_PASSWORD, 'utf8');
  const candidateBuf = Buffer.from(candidate, 'utf8');
  if (expectedBuf.length !== candidateBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, candidateBuf);
}

// Middleware לבדיקת אבטחה של האדמין
const authenticateAdmin = (req, res, next) => {
  if (!ADMIN_PASSWORD) {
    return res.status(500).json({ message: 'Admin password is not configured on the server' });
  }
  const password = req.headers['x-admin-password'];
  if (isValidAdminPassword(password)) {
    return next();
  }
  return res.status(401).json({ message: 'Unauthorized' });
};

// --- 1. נתיב שמירת משוב חדש (תואם לאתר הלקוח) ---
app.post('/api/feedbacks', async (req, res) => {
  try {
    // השרת מושך רק את מה שהאתר שולח: דירוג אחד ונושא
    const { name, phone, issue, comment, rating } = req.body;
    const numericRating = Number(rating);

    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ error: 'Rating must be a number between 1 and 5' });
    }

    const newFeedback = {
      name: typeof name === 'string' && name.trim() ? name.trim().slice(0, 100) : 'אנונימי',
      phone: typeof phone === 'string' ? phone.trim().slice(0, 20) : '',
      issue: typeof issue === 'string' && issue.trim() ? issue.trim().slice(0, 50) : 'כללי',
      rating: numericRating,
      comment: typeof comment === 'string' ? comment.trim().slice(0, 2000) : '',
      date: new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem' }),
      createdAt: new Date().toISOString()
    };

    const docRef = await db.collection(FEEDBACKS_COLLECTION).add(newFeedback);
    res.status(201).json({ message: 'Feedback saved successfully!', id: docRef.id });
  } catch (error) {
    console.error('Error saving feedback:', error);
    res.status(500).json({ error: 'Failed to save feedback' });
  }
});

// --- 2. נתיב התחברות ללוח הבקרה ---
app.post('/api/admin/login', (req, res) => {
  if (!ADMIN_PASSWORD) {
    return res.status(500).json({ message: 'Admin password is not configured on the server' });
  }
  const { password } = req.body || {};
  if (isValidAdminPassword(password)) {
    return res.status(200).json({ message: 'Login successful' });
  }
  return res.status(401).json({ message: 'Invalid password' });
});

// --- 3. נתיב קבלת נתונים ללוח הבקרה (סטטיסטיקות + גרפים) ---
app.get('/api/admin/stats', authenticateAdmin, async (req, res) => {
  try {
    const snapshot = await db.collection(FEEDBACKS_COLLECTION).orderBy('createdAt', 'desc').get();
    const feedbacks = [];
    snapshot.forEach(doc => {
      feedbacks.push({ id: doc.id, ...doc.data() });
    });

    // חישוב אוטומטי של הסטטיסטיקות עבור דף האדמין שלך
    const total = feedbacks.length;
    const avgRating = total > 0 ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / total).toFixed(1) : 0;
    
    const issuesCount = {
      'שירות': feedbacks.filter(f => f.issue === 'שירות').length,
      'אוכל': feedbacks.filter(f => f.issue === 'אוכל').length,
      'ניקיון': feedbacks.filter(f => f.issue === 'ניקיון').length,
      'אחר': feedbacks.filter(f => f.issue === 'אחר' || f.issue === 'כללי').length
    };

    res.json({
      stats: {
        total,
        avgRating: Number(avgRating),
        issues: issuesCount
      },
      feedbacks
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// --- 4. נתיב מחיקת משוב ---
app.delete('/api/admin/feedback/:id', authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection(FEEDBACKS_COLLECTION).doc(id).delete();
    res.status(200).json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    console.error('Error deleting feedback:', error);
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});

// הפעלת השרת
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Bashert Firebase Server running on port ${PORT}`);
});