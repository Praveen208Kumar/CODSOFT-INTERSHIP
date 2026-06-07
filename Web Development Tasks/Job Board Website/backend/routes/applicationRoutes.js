const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const multer = require('multer');
const { applyToJob, getCandidateApplications, getJobApplications } = require('../controllers/applicationController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

router.post('/', auth, upload.single('resume'), applyToJob);
router.get('/candidate', auth, getCandidateApplications);
router.get('/job/:jobId', auth, getJobApplications);

module.exports = router;
