const express = require('express');
const router = express.Router();
const agreementController = require('./agreement.controller');
const { authenticate } = require('../../middleware/authenticate');

router.get('/', authenticate, agreementController.getMyAgreements);
router.post('/', authenticate, agreementController.createAgreement);


module.exports = router;