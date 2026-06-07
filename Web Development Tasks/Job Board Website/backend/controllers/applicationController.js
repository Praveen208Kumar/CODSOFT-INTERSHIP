const Application = require('../models/Application');
const Job = require('../models/Job');

exports.applyToJob = async (req, res) => {
    try {
        if (req.user.role !== 'candidate') return res.status(403).json({ msg: 'Only candidates can apply to jobs' });
        
        const application = new Application({
            job: req.body.jobId,
            candidate: req.user.id,
            resume: req.file.path
        });

        await application.save();
        res.status(201).json(application);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCandidateApplications = async (req, res) => {
    try {
        const applications = await Application.find({ candidate: req.user.id }).populate('job');
        res.json(applications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getJobApplications = async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId);
        if (!job || job.employer.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Unauthorized' });
        }
        const applications = await Application.find({ job: req.params.jobId }).populate('candidate', '-password');
        res.json(applications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
