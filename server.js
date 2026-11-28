const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());

app.use(cors({
    origin: 'https://srivastavashaurya2007-coder.github.io'
}));

const User = mongoose.model('User', {
    name: {
        type: String,
        required: true
    }
});

app.get('/', (req, res) => {
    res.send('MERN Backend is running!');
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

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected');

        app.listen(PORT, () => {
            console.log('Server running on port ' + PORT);
        });
    })
    .catch(error => {
        console.log('MongoDB Error:', error);
    });
