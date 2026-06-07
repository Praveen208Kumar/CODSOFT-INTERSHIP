import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../api';
import JobCard from '../components/JobCard';

const JobList = () => {
    const [jobs, setJobs] = useState([]);
    const { search } = useLocation();
    const query = new URLSearchParams(search);
    const searchTerm = query.get('search') || '';

    useEffect(() => {
        const fetchJobs = async () => {
            const res = await api.get(`/jobs?search=${searchTerm}`);
            setJobs(res.data);
        };
        fetchJobs();
    }, [searchTerm]);

    return (
        <div className="job-list container">
            <h1>Browse All Jobs</h1>
            <div className="job-grid">
                {jobs.length > 0 ? (
                    jobs.map(job => <JobCard key={job._id} job={job} />)
                ) : (
                    <p>No jobs found.</p>
                )}
            </div>
        </div>
    );
};

export default JobList;
