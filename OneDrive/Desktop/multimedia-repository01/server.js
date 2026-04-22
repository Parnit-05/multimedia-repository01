const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./database');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Create uploads folder if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Setup multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const type = req.body.type || 'general';
    const typeDir = path.join(uploadsDir, type);
    if (!fs.existsSync(typeDir)) {
      fs.mkdirSync(typeDir, { recursive: true });
    }
    cb(null, typeDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// =================== PHOTO ROUTES ===================

// Get all photos
app.get('/api/photos', (req, res) => {
  db.all('SELECT * FROM photos ORDER BY upload_date DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Upload photo
app.post('/api/photos', upload.single('file'), (req, res) => {
  const { title, photographer } = req.body;
  const filePath = `/uploads/photos/${req.file.filename}`;
  
  db.run(
    'INSERT INTO photos (title, photographer, file_path, file_name) VALUES (?, ?, ?, ?)',
    [title || 'Untitled', photographer || 'Unknown', filePath, req.file.filename],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Photo uploaded successfully' });
    }
  );
});

// Delete photo
app.delete('/api/photos/:id', (req, res) => {
  db.get('SELECT file_name FROM photos WHERE id = ?', [req.params.id], (err, row) => {
    if (!row) return res.status(404).json({ error: 'Photo not found' });
    
    const filePath = path.join(__dirname, 'uploads/photos', row.file_name);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    
    db.run('DELETE FROM photos WHERE id = ?', [req.params.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Photo deleted' });
    });
  });
});

// =================== VIDEO ROUTES ===================

// Get all videos
app.get('/api/videos', (req, res) => {
  db.all('SELECT * FROM videos ORDER BY upload_date DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Upload video
app.post('/api/videos', upload.single('file'), (req, res) => {
  const { title, director, duration, genre, resolution } = req.body;
  const filePath = `/uploads/videos/${req.file.filename}`;
  
  db.run(
    'INSERT INTO videos (title, director, duration, genre, resolution, file_path, file_name) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [title || 'Untitled', director || 'Unknown', duration || '0:00', genre || 'General', resolution || 'Unknown', filePath, req.file.filename],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Video uploaded successfully' });
    }
  );
});

// Delete video
app.delete('/api/videos/:id', (req, res) => {
  db.get('SELECT file_name FROM videos WHERE id = ?', [req.params.id], (err, row) => {
    if (!row) return res.status(404).json({ error: 'Video not found' });
    
    const filePath = path.join(__dirname, 'uploads/videos', row.file_name);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    
    db.run('DELETE FROM videos WHERE id = ?', [req.params.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Video deleted' });
    });
  });
});

// =================== MUSIC ROUTES ===================

// Get all music
app.get('/api/music', (req, res) => {
  db.all('SELECT * FROM music ORDER BY upload_date DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Upload music
app.post('/api/music', upload.single('file'), (req, res) => {
  const { title, artist, album, genre, duration, release_year } = req.body;
  const filePath = `/uploads/music/${req.file.filename}`;
  
  db.run(
    'INSERT INTO music (title, artist, album, genre, duration, release_year, file_path, file_name) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [title || 'Untitled', artist || 'Unknown', album || 'Unknown', genre || 'General', duration || '0:00', release_year || 'Unknown', filePath, req.file.filename],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Music uploaded successfully' });
    }
  );
});

// Delete music
app.delete('/api/music/:id', (req, res) => {
  db.get('SELECT file_name FROM music WHERE id = ?', [req.params.id], (err, row) => {
    if (!row) return res.status(404).json({ error: 'Music not found' });
    
    const filePath = path.join(__dirname, 'uploads/music', row.file_name);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    
    db.run('DELETE FROM music WHERE id = ?', [req.params.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Music deleted' });
    });
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});