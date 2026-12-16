const express = require('express');
const cors = require('cors');
const authRoutes = require('./modules/auth/auth.routes');
const propertyRoutes = require('./modules/properties/property.routes');
const agreementRoutes = require('./modules/agreements/agreement.routes');
const transactionRoutes = require('./modules/transactions/transaction.routes')

const app = express();

app.use(cors({
    origin:[
        'https://your-vercel-app.vercel.app',
        'http://localhost:5173'
    ],
    credentials: true
}));
app.use(express.json()); 

// THIS IS THE EXACT ROUTE POSTMAN NEEDS
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/properties', propertyRoutes);
app.use('/api/v1/agreements', agreementRoutes);
app.use('/api/v1/transactions', transactionRoutes);

module.exports = app;