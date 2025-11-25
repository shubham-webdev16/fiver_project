const express = require('express');
const { sendMessage, getMessages } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, sendMessage);
router.get('/:contractId', protect, getMessages);

module.exports = router;