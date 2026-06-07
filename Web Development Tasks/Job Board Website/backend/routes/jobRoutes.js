const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createJob, getJobs, getJobById, getEmployerJobs } = require('../controllers/jobController');

router.post('/', auth, createJob);
router.get('/', getJobs);
router.get('/employer', auth, getEmployerJobs);
router.get('/:id', getJobById);

module.exports = router;
