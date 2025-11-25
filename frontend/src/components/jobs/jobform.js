import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../../utils/api';

const JobForm = () => {
  const { user } = useSelector(state => state.auth);
  const [formData, setFormData] = useState({ title: '', description: '', budget: '', skills: '', deadline: '' });

  if (!user || user.role !== 'client') {
    return <p>You must be logged in as a client to post jobs.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/jobs', { ...formData, skills: formData.skills.split(',') });
      alert('Job posted!');
      window.location.reload();  // पेज रिफ्रेश करें जॉब दिखाने के लिए
    } catch (err) {
      console.error('Error posting job:', err);
      alert('Failed to post job: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Post a Job</h2>
      <input type="text" placeholder="Title" onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
      <textarea placeholder="Description" onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
      <input type="number" placeholder="Budget" onChange={(e) => setFormData({ ...formData, budget: e.target.value })} required />
      <input type="text" placeholder="Skills (comma-separated)" onChange={(e) => setFormData({ ...formData, skills: e.target.value })} required />
      <input type="date" onChange={(e) => setFormData({ ...formData, deadline: e.target.value })} required />
      <button type="submit">Post Job</button>
    </form>
  );
};

export default JobForm;