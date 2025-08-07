const express = require('express');
const router = express.Router();
const urlController = require('../controllers/urlController');
const logger = require('../middleware/logger');

router.use(logger);

router.post('/shorturls', urlController.createShortUrl);
router.get('/shorturls/:shortcode', urlController.getShortUrlStats);
router.get('/:shortcode', urlController.redirectShortUrl);

module.exports = router;