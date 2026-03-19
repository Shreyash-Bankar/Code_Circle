import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('created'); 
  const [createdProjects, setCreatedProjects] = useState([]);
  const [appliedProjects, setAppliedProjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [createdRes, appliedRes] = await Promise.all([
          axios.get('/api/projects/myprojects'),
          axios.get('/api/applications/myapplications')
        ]);
        setCreatedProjects(createdRes.data);
        setAppliedProjects(appliedRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    if (user) fetchData();
  }, [user]);

  if (!user) return <div className="text-center mt-4">Please log in to view your dashboard.</div>;

  return (
    <div>
      <h2 className="mb-4">Welcome, {user.name}</h2>
      
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
        <button 
          className={`btn ${activeTab === 'created' ? 'btn-primary' : 'btn-outline'}`}
          style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottom: activeTab === 'created' ? 'none' : '' }}
          onClick={() => setActiveTab('created')}
        >
          Created Projects ({createdProjects.length})
        </button>
        <button 
          className={`btn ${activeTab === 'applied' ? 'btn-primary' : 'btn-outline'}`}
          style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottom: activeTab === 'applied' ? 'none' : '' }}
          onClick={() => setActiveTab('applied')}
        >
          Applied Projects ({appliedProjects.length})
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {activeTab === 'created' ? (
          createdProjects.length > 0 ? createdProjects.map(project => (
            <div key={project._id} className="card">
              <h3>{project.title}</h3>
              <p className="text-secondary mb-2">Status: {project.status}</p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <Link to={`/project/${project._id}`} className="btn btn-outline" style={{ flex: 1, textAlign: 'center' }}>Manage Applicants</Link>
              </div>
            </div>
          )) : <p className="text-secondary" style={{ gridColumn: '1 / -1' }}>You haven't created any projects yet. <Link to="/create-project">Create one now.</Link></p>
        ) : (
          appliedProjects.length > 0 ? appliedProjects.map(app => (
            <div key={app._id} className="card">
              <h3>{app.project?.title || 'Deleted Project'}</h3>
              <p className="text-secondary mb-2">Creator: {app.project?.creator?.name || 'Unknown'}</p>
              <p>Status: <span className={`btn btn-sm ${app.status === 'Accepted' ? 'btn-success' : app.status === 'Rejected' ? 'btn-danger' : 'btn-outline'}`} style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem', pointerEvents: 'none' }}>{app.status}</span></p>
              {app.project && <Link to={`/project/${app.project._id}`} className="btn btn-outline mt-2" style={{ display: 'block', textAlign: 'center' }}>View Project</Link>}
            </div>
          )) : <p className="text-secondary" style={{ gridColumn: '1 / -1' }}>You haven't applied to any projects yet. <Link to="/">Explore projects.</Link></p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
