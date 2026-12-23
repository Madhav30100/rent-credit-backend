const express = require('express');
const router = express.Router();
const transactionController = require('./transaction.controller');
const { authenticate } = require('../../middleware/authenticate');

router.post('/pay', authenticate, transactionController.payRent);
router.get('/landlord',authenticate,transactionController.getLandlordTransactions);

module.exports = router;