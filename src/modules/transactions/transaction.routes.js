const express = require('express');
const router = express.Router();
const transactionController = require('./transaction.controller');
const { authenticate } = require('../../midddleware/authenticate');

router.post('/pay',authenticate, transactionController.payRent);

module.exports = router;