const express = require('express');
const { createBid, getBidsForJob } = require('../controllers/bidController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, createBid);
router.get('/:jobId', getBidsForJob);

module.exports = router;