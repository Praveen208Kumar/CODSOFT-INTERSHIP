import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

const JobDetail = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [job, setJob] = useState(null);
    const [resume, setResume] = useState(null);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        const fetchJob = async () => {
            const res = await api.get(`/jobs/${id}`);
            setJob(res.data);
        };
        fetchJob();
    }, [id]);

    const handleApply = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('jobId', id);
        formData.append('resume', resume);

        try {
            await api.post('/applications', formData);
            setMsg('Application submitted successfully!');
        } catch (err) {
            setMsg('Error submitting application.');
        }
    };

    if (!job) return <p>Loading...</p>;

    return (
        <div className="job-detail container">
            <div className="detail-header">
                <h1>{job.title}</h1>
                <p className="company">{job.company}</p>
                <p>{job.location} | {job.salary}</p>
            </div>
            
            <div className="detail-body">
                <h3>Job Description</h3>
                <p>{job.description}</p>
                <h3>Requirements</h3>
                <p>{job.requirements}</p>
            </div>

            {user?.role === 'candidate' && (
                <div className="apply-section">
                    <h3>Apply for this position</h3>
                    <form onSubmit={handleApply}>
                        <input type="file" onChange={(e) => setResume(e.target.files[0])} required />
                        <button type="submit">Submit Application</button>
                    </form>
                    {msg && <p className="status-msg">{msg}</p>}
                </div>
            )}
        </div>
    );
};

export default JobDetail;
