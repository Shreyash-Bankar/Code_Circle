import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ProjectDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [applications, setApplications] = useState([]);
  const [applyComment, setApplyComment] = useState('');
  const [applyFile, setApplyFile] = useState(null);
  const [showApply, setShowApply] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data } = await axios.get(`/api/projects/${id}`);
        setProject(data);
        if (user && data.creator._id === user._id) {
          const appsRes = await axios.get(`/api/applications/project/${id}`);
          setApplications(appsRes.data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchProject();
  }, [id, user]);

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('comment', applyComment);
      if (applyFile) formData.append('resume', applyFile);
      
      await axios.post(`/api/applications/${id}`, formData);
      setMessage('Application submitted successfully!');
      setShowApply(false);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to apply');
    }
  };

  const handleStatusUpdate = async (appId, status) => {
    try {
      await axios.put(`/api/applications/${appId}/status`, { status });
      setApplications(applications.map(app => app._id === appId ? { ...app, status } : app));
    } catch (error) {
        console.error("Failed to update status", error);
    }
  };

  const handleProjectStatusToggle = async () => {
    try {
      const newStatus = project.status === 'Open' ? 'Closed' : 'Open';
      const { data } = await axios.put(`/api/projects/${project._id}/status`, { status: newStatus });
      setProject(data);
    } catch (error) {
      console.error('Failed to update project status', error);
      setMessage(error.response?.data?.message || 'Failed to update project status');
    }
  };

  if (!project) return <div className="text-center mt-4">Loading project details...</div>;

  const isCreator = user && (project.creator._id === user._id || project.creator === user._id);

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {project.thumbnailUrl && <img src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${project.thumbnailUrl}`} alt={project.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1.5rem' }} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h2>{project.title}</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span className={`btn ${project.status === 'Open' ? 'btn-success' : 'btn-danger'}`} style={{ pointerEvents: 'none' }}>{project.status}</span>
          {isCreator && (
            <button onClick={handleProjectStatusToggle} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
               Mark as {project.status === 'Open' ? 'Closed' : 'Open'}
            </button>
          )}
        </div>
      </div>
      
      <p className="text-secondary mt-1 mb-4">Posted by: {project.creator.name} ({project.creator.email})</p>
      
      <div className="mb-4">
        <h4>Description</h4>
        <p style={{ whiteSpace: 'pre-wrap' }}>{project.description}</p>
      </div>

      <div className="mb-4">
        <h4>Required Skills</h4>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          {project.requiredSkills.map((skill, idx) => (
            <span key={idx} style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '0.3rem 0.8rem', borderRadius: '12px', color: 'var(--accent-hover)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
              {skill}
            </span>
          ))}
        </div>
      </div>
      
      {project.docUrl && (
        <div className="mb-4">
          <h4>Attachments</h4>
          <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${project.docUrl}`} target="_blank" rel="noreferrer" className="btn btn-outline mt-2">View Attached Document</a>
        </div>
      )}

      {message && <div className="btn-success mb-4" style={{ padding: '0.5rem', borderRadius: '4px', textAlign: 'center' }}>{message}</div>}

      {!isCreator && project.status === 'Open' && (user ? (
        !showApply ? (
          <button className="btn btn-primary" onClick={() => setShowApply(true)}>Apply for this Project</button>
        ) : (
          <form className="mt-4" onSubmit={handleApply} style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '8px' }}>
             <h4>Submit Application</h4>
             <div className="form-group mt-2">
               <label>Cover Letter / Comment</label>
               <textarea className="form-control" rows="4" value={applyComment} onChange={(e) => setApplyComment(e.target.value)} required></textarea>
             </div>
             <div className="form-group">
               <label>Custom Resume (Optional, otherwise profile resume is used)</label>
               <input type="file" className="form-control" onChange={(e) => setApplyFile(e.target.files[0])} />
             </div>
             <div style={{ display: 'flex', gap: '1rem' }}>
               <button type="submit" className="btn btn-primary">Submit</button>
               <button type="button" className="btn btn-outline" onClick={() => setShowApply(false)}>Cancel</button>
             </div>
          </form>
        )
      ) : (
        <p><Link to="/login">Log in to apply</Link></p>
      ))}

      {isCreator && (
        <div className="mt-4" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <h3>Applications ({applications.length})</h3>
          {applications.length === 0 ? <p className="text-secondary mt-2">No applications yet.</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
               {applications.map(app => (
                 <div key={app._id} style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <h4 style={{ margin: 0 }}>{app.applicant.name}</h4>
                      <span className={`btn btn-sm ${app.status === 'Accepted' ? 'btn-success' : app.status === 'Rejected' ? 'btn-danger' : 'btn-outline'}`} style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem', pointerEvents: 'none' }}>{app.status}</span>
                    </div>
                    <p className="text-secondary" style={{ fontSize: '0.9rem' }}>{app.applicant.email}</p>
                    <p className="mt-2 mb-2"><strong>Comment:</strong> {app.comment}</p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {app.applicant.skills && app.applicant.skills.map(s => <span key={s} style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{s}</span>)}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                      {app.resumeUrl && <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${app.resumeUrl}`} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ fontSize: '0.85rem' }}>View Resume</a>}
                      {app.status === 'Pending' && (
                        <>
                          <button className="btn btn-success" style={{ fontSize: '0.85rem' }} onClick={() => handleStatusUpdate(app._id, 'Accepted')}>Accept</button>
                          <button className="btn btn-danger" style={{ fontSize: '0.85rem' }} onClick={() => handleStatusUpdate(app._id, 'Rejected')}>Reject</button>
                        </>
                      )}
                    </div>
                 </div>
               ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
