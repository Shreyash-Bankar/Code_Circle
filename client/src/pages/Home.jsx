import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [keyword, setKeyword] = useState('');

  const fetchProjects = async (search = '') => {
    try {
      const { data } = await axios.get(`/api/projects?keyword=${search}`);
      setProjects(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProjects(keyword);
  };

  return (
    <div>
      <div className="text-center" style={{ padding: '4rem 0' }}>
         <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Find Your Dream Team</h1>
         <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
           Connect with developers, join exciting open-source projects, and build amazing products together.
         </p>
         <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', maxWidth: '500px', margin: '0 auto' }}>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search by title or skills..." 
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button type="submit" className="btn btn-primary"><FaSearch /></button>
         </form>
      </div>

      <h2 className="mb-4">Available Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {projects.map(project => (
           <div key={project._id} className="card py-3">
             {project.thumbnailUrl && <img src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${project.thumbnailUrl}`} alt={project.title} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />}
             <h3 style={{ marginBottom: '0.5rem' }}>{project.title}</h3>
             <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{project.description}</p>
             <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
               {project.requiredSkills.map((skill, idx) => (
                 <span key={idx} style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--accent-hover)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                   {skill}
                 </span>
               ))}
             </div>
             <Link to={`/project/${project._id}`} className="btn btn-outline" style={{ width: '100%', textAlign: 'center', display: 'block' }}>View Details</Link>
           </div>
        ))}
        {projects.length === 0 && <p className="text-secondary text-center" style={{ gridColumn: '1 / -1' }}>No projects found. Be the first to post one!</p>}
      </div>
    </div>
  );
};

export default Home;
