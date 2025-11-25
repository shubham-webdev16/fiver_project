const express = require('express');
const { createJob, getJobs, getJobById } = require('../controllers/jobController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, createJob);
router.get('/', getJobs);
router.get('/:id', getJobById);

module.exports = router;