import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({ name: '', bio: '', skills: '' });
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        skills: user.skills ? user.skills.join(', ') : ''
      });
    }
  }, [user]);

  if (!user) return <div className="text-center mt-4">Please log in to view your profile.</div>;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('bio', formData.bio);
      form.append('skills', formData.skills);
      if (resume) form.append('resume', resume);

      const { data } = await axios.put('/api/auth/profile', form);
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setMessage('Profile updated successfully!');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="card animate-fade-in" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2 className="mb-4 text-center">Your Profile</h2>
      {message && <div className={message.includes('failed') ? "btn-danger" : "btn-success"} style={{ padding: '0.5rem', borderRadius: '4px', textAlign: 'center', marginBottom: '1rem' }}>{message}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" className="form-control" value={user.email} disabled style={{ opacity: 0.7 }} />
        </div>
        <div className="form-group">
          <label>Bio</label>
          <textarea name="bio" className="form-control" rows="4" value={formData.bio} onChange={handleChange} placeholder="Tell others about yourself..."></textarea>
        </div>
        <div className="form-group">
          <label>Skills (comma separated)</label>
          <input type="text" name="skills" className="form-control" value={formData.skills} onChange={handleChange} />
        </div>
        
        <div className="form-group mt-4">
          <label>Upload New Resume (PDF)</label>
          <input type="file" accept=".pdf" className="form-control" onChange={e => setResume(e.target.files[0])} />
          {user.resumeUrl && (
            <div className="mt-2 text-center">
              <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${user.resumeUrl}`} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}>View Current Resume</a>
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary mt-2" style={{ width: '100%' }}>Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;
