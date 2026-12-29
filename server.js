const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ||'',
    database: process.env.DB_NAME || 'cybersafe_db',
    port: process.env.DB_PORT || 3306,
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err.message);
        return;
    }
    console.log('Connected to CyberSafe MySQL Database!');
});

app.post('/api/report', (req, res) => {
    const { full_name, email, issue_type, description } = req.body;
    const sql = 'INSERT INTO reports (full_name, email, issue_type, description) VALUES (?, ?, ?, ?)';

    db.query(sql, [full_name, email, issue_type, description], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to save report to database.' });
        }
        res.status(200).json({ success: 'Your CyberSafe report has been submitted successfully!' });
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});