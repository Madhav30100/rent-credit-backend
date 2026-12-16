const express = require('express');
const cors = require('cors');


const app = express();

app.use(cors({
    origin:[
        'https://rent-credit-frontend.vercel.app/',
        'http://localhost:5173'
    ],
    methods:['GET','PUSH','PUT','PATCH','DELETE','OPTIONS'],
    allowedHeaders:['Content-Type','Authorization'],
    credentials: true
}));

app.options('*',cors());

app.use(express.json()); 

const authRoutes = require('./modules/auth/auth.routes');
const propertyRoutes = require('./modules/properties/property.routes');
const agreementRoutes = require('./modules/agreements/agreement.routes');
const transactionRoutes = require('./modules/transactions/transaction.routes')

// THIS IS THE EXACT ROUTE POSTMAN NEEDS
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/properties', propertyRoutes);
app.use('/api/v1/agreements', agreementRoutes);
app.use('/api/v1/transactions', transactionRoutes);

module.exports = app;