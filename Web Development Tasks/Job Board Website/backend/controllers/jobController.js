const Job = require('../models/Job');

exports.createJob = async (req, res) => {
    try {
        if (req.user.role !== 'employer') return res.status(403).json({ msg: 'Only employers can post jobs' });
        const newJob = new Job({ ...req.body, employer: req.user.id });
        const job = await newJob.save();
        res.status(201).json(job);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getJobs = async (req, res) => {
    try {
        const { search, location } = req.query;
        let query = {};
        if (search) query.title = { $regex: search, $options: 'i' };
        if (location) query.location = { $regex: location, $options: 'i' };

        const jobs = await Job.find(query).sort({ createdAt: -1 });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ msg: 'Job not found' });
        res.json(job);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getEmployerJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ employer: req.user.id });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
