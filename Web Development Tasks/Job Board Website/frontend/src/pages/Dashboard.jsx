import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [newJob, setNewJob] = useState({ title: '', company: '', location: '', salary: '', description: '', requirements: '' });

    useEffect(() => {
        const fetchData = async () => {
            if (user?.role === 'employer') {
                const res = await api.get('/jobs/employer');
                setJobs(res.data);
            } else {
                const res = await api.get('/applications/candidate');
                setApplications(res.data);
            }
        };
        if (user) fetchData();
    }, [user]);

    const handlePostJob = async (e) => {
        e.preventDefault();
        await api.post('/jobs', newJob);
        window.location.reload();
    };

    return (
        <div className="dashboard container">
            <h1>Welcome, {user?.name}</h1>
            
            {user?.role === 'employer' ? (
                <div className="employer-view">
                    <section className="post-job">
                        <h3>Post a New Job</h3>
                        <form onSubmit={handlePostJob}>
                            <input type="text" placeholder="Job Title" onChange={(e) => setNewJob({...newJob, title: e.target.value})} required />
                            <input type="text" placeholder="Company Name" onChange={(e) => setNewJob({...newJob, company: e.target.value})} required />
                            <input type="text" placeholder="Location" onChange={(e) => setNewJob({...newJob, location: e.target.value})} required />
                            <input type="text" placeholder="Salary Range" onChange={(e) => setNewJob({...newJob, salary: e.target.value})} />
                            <textarea placeholder="Job Description" onChange={(e) => setNewJob({...newJob, description: e.target.value})} required></textarea>
                            <button type="submit">Post Job</button>
                        </form>
                    </section>

                    <section className="my-jobs">
                        <h3>Your Posted Jobs</h3>
                        {jobs.map(job => (
                            <div key={job._id} className="job-row">
                                <span>{job.title}</span>
                                <button onClick={() => window.location.href=`/dashboard/jobs/${job._id}`}>View Applicants</button>
                            </div>
                        ))}
                    </section>
                </div>
            ) : (
                <div className="candidate-view">
                    <h3>My Applications</h3>
                    <div className="app-grid">
                        {applications.map(app => (
                            <div key={app._id} className="app-card">
                                <h4>{app.job.title}</h4>
                                <p>{app.job.company}</p>
                                <span className={`status ${app.status}`}>{app.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
