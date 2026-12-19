const express = require('express');
const router = express.Router();
const transactionController = require('./transaction.controller');
const { authenticate } = require('../../middleware/authenticate');

router.post('/pay', authenticate, transactionController.payRent);

module.exports = router;