import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const CreateProject = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', description: '', requiredSkills: '' });
  const [thumbnail, setThumbnail] = useState(null);
  const [document, setDocument] = useState(null);
  const [error, setError] = useState('');

  if (!user) {
    return <div className="text-center mt-4">Please log in to post a project.</div>;
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const form = new FormData();
    form.append('title', formData.title);
    form.append('description', formData.description);
    form.append('requiredSkills', formData.requiredSkills);
    if (thumbnail) form.append('thumbnail', thumbnail);
    if (document) form.append('document', document);

    try {
      const { data } = await axios.post('/api/projects', form);
      navigate(`/project/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create project');
    }
  };

  return (
    <div className="card animate-fade-in" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2 className="mb-4 text-center">Post a New Project</h2>
      {error && <div className="btn-danger mb-4 text-center" style={{ padding: '0.5rem', borderRadius: '4px' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Project Title</label>
          <input type="text" name="title" className="form-control" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" className="form-control" rows="5" onChange={handleChange} required></textarea>
        </div>
        <div className="form-group">
          <label>Required Skills (comma separated)</label>
          <input type="text" name="requiredSkills" className="form-control" placeholder="React, Node.js, UI/UX" onChange={handleChange} required />
        </div>
        
        <div className="form-group mt-4">
          <label>Thumbnail Image (Optional)</label>
          <input type="file" accept="image/*" className="form-control" onChange={e => setThumbnail(e.target.files[0])} />
        </div>
        <div className="form-group">
          <label>Project Blueprint / Docs (Optional PDF)</label>
          <input type="file" accept=".pdf,.doc,.docx" className="form-control" onChange={e => setDocument(e.target.files[0])} />
        </div>

        <button type="submit" className="btn btn-primary mt-2" style={{ width: '100%' }}>Create Project</button>
      </form>
    </div>
  );
};

export default CreateProject;
