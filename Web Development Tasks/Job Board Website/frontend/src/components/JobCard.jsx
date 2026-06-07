import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
    return (
        <div className="job-card">
            <h3>{job.title}</h3>
            <p className="company">{job.company}</p>
            <p className="location"><i className="fas fa-map-marker-alt"></i> {job.location}</p>
            <p className="salary">{job.salary}</p>
            <Link to={`/jobs/${job._id}`} className="view-btn">View Details</Link>
        </div>
    );
};

export default JobCard;
