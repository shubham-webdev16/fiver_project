const express = require('express');
const { createContract, getContract } = require('../controllers/contractController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, createContract);
router.get('/:id', getContract);

module.exports = router;