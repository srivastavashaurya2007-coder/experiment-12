const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const User = mongoose.model('User', {
    name: String
});

app.get('/', (req, res) => {
    res.send("MERN Backend Running");
});

app.post('/add', async (req, res) => {
    try {
        const user = new User({
            name: req.body.name
        });

        await user.save();
        res.send("User Added Successfully");
    } catch (error) {
        res.status(500).send("Error adding user");
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
