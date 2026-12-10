const express = require('express');
const mongoose = require('mongoose');
const schema = require('./models/schema.js'); // <-- .default hata diya
const path = require('path');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files from the 'public' directory

const PORT = 3000;
const HOST = 'localhost';

// Serve static HTML file
app.get('/me', (req, res) => {
    res.sendFile(path.join(__dirname, 'public.html'));
});

// POST Route: Save Data
app.post('/S_data', async (req, res) => {
    try {
        const name = req.body?.name || "Tayyab";
        const salary = req.body?.salary || 40000;
        const p_language = req.body?.p_language || "JavaScript";
        const isManager = req.body?.isManager !== undefined ? req.body.isManager : true;

        const data = await schema.create({
            Name: name,
            Salary: salary,
            p_language: p_language,
            isManager: isManager
        });

        res.status(201).json({
            success: true,
            message: 'Data successfully database mein save ho gaya hai!',
            data: data
        });

    } catch (error) {
        console.error('Error saving data:', error);
        res.status(500).json({
            success: false,
            message: 'Server error, data save nahi ho saka.',
            error: error.message
        });
    }
});

// DELETE Route: Remove Data
app.delete('/R_data', async (req, res) => {
    try {
        await schema.deleteMany({});

        res.status(200).json({
            success: true,
            message: 'Data successfully database se remove ho gaya hai!'
        });
    } catch (error) {
        console.error('Error removing data:', error);
        res.status(500).json({
            success: false,
            message: 'Server error, data delete nahi ho saka.',
            error: error.message
        });
    }
});

// Database Connection & Server Start
async function startServer() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/data');
        console.log('MongoDB Connected Successfully!');

        app.listen(PORT, HOST, () => {
            console.log(`Server running at http://${HOST}:${PORT}/`);
        });

    } catch (err) {
        console.error('Database connection failed:', err);
    }
}

startServer();
