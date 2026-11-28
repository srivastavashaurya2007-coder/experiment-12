const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'frontend', 'public', 'index.html')
    );
});

app.get('/app.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'app.js'));
});

app.get('/src.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'src.css'));
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB Error:', err));

const User = mongoose.model('User', {
    name: String
});

app.post('/add', async (req, res) => {
    try {
        const user = new User({
            name: req.body.name
        });

        await user.save();

        res.send('User Added Successfully!');
    } catch (error) {
        res.status(500).send('Error adding user');
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
});
