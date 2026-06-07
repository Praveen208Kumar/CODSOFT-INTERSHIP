import { useState, useEffect } from 'react';
import api from '../api';
import JobCard from '../components/JobCard';

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            const res = await api.get('/jobs');
            setJobs(res.data.slice(0, 6));
        };
        fetchJobs();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        window.location.href = `/jobs?search=${search}`;
    };

    return (
        <div className="home">
            <header className="hero">
                <div className="container">
                    <h1>Find Your Next <span>Big Career</span> Move</h1>
                    <p>Connecting the best talent with the most innovative companies.</p>
                    <form onSubmit={handleSearch} className="search-bar">
                        <input 
                            type="text" 
                            placeholder="Job title, keywords..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button type="submit">Search</button>
                    </form>
                </div>
            </header>

            <section className="featured-jobs container">
                <h2>Featured Opportunities</h2>
                <div className="job-grid">
                    {jobs.map(job => <JobCard key={job._id} job={job} />)}
                </div>
            </section>
        </div>
    );
};

export default Home;
