const express = require('express');
const router = express.Router();
const propertyController = require('./property.controller');
const { authenticate } = require('../../middleware/authenticate');

router.post('/', authenticate, propertyController.addProperty);
router.get('/', authenticate, propertyController.getMyproperties);

module.exports = router;

