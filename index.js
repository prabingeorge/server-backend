require('dotenv').config();
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const mongoString = process.env.DATABASE_URL;

const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/user');
const transactionsRoutes = require('./routes/transactions');

mongoose.connect(mongoString);
const database = mongoose.connection;

database.on('error', (error) => {
    console.log(error)
})

database.once('connected', () => {
    console.log('Database Connected');
})
const app = express();
app.use(cors())
app.use(express.json());

app.use('/api/user', userRoutes)
app.use('/api/admin', adminRoutes);
app.use('/api/transactions', transactionsRoutes);

app.listen(3000, () => {
    console.log(`Server Started at ${3000}`)
})