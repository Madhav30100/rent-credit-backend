const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Allow all origins for demo (safe enough for MVP testing)
app.use(cors({
  origin: [
    'https://rent-credit-frontend.vercel.app',
    'http://localhost:5173'
  ],
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
  credentials: true
}));

// Request logger so you can see requests in Render Logs
app.use((req, res, next) => {
  console.log(`[REQ] ${req.method} ${req.originalUrl} | Origin: ${req.headers.origin}`);
  next();
});

// Parse JSON AFTER CORS
app.use(express.json());

// Routes
const authRoutes = require('./modules/auth/auth.routes');
const propertyRoutes = require('./modules/properties/property.routes');
const agreementRoutes = require('./modules/agreements/agreement.routes');
const transactionRoutes = require('./modules/transactions/transaction.routes');
const cmsRoutes = require('./modules/cms/cms.routes');

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/properties', propertyRoutes);
app.use('/api/v1/agreements', agreementRoutes);
app.use('/api/v1/transactions', transactionRoutes);
app.use('/api/v1/cms', cmsRoutes)

module.exports = app;