const express = require('express');
const router = express.Router();
const { shortenUrl, redirectToOriginal } = require('../controllers/urlController');

// Route to shorten a URL
router.post('/api/shorten', shortenUrl);

// Route to redirect from the shortcode to the original URL
router.get('/:shortCode', redirectToOriginal);

module.exports = router;
