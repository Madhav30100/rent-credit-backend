const express = require('express');
const router = express.Router();
const cms = require('./cms.controller');
const {authenticate} = require('../../middleware/authenticate');
const {authorize} = require('../../middleware/authorize');

// Public routes
router.get('/settings', cms.getSettings);
router.get('/pages/:slug', cms.getPageBySlug);
router.get('/faqs', cms.getFaqs);

// Admin routes
router.put('/admin/settings', authenticate, authorize('admin'), cms.upsertSettings);
router.put('/admin/pages/:slug', authenticate, authorize('admin'), cms.upsertPage);
router.post('/admin/faqs', authenticate, authorize('admin'), cms.createFaq);
router.delete('/admin/faqs/:id', authenticate, authorize('admin'), cms.deleteFaq);

module.exports = router;