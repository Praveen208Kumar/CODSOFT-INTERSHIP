const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb:

mongoose.connect(MONGO_URI)
    .then(() => console.log('Database Connected'))
    .catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send('NextStep API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
