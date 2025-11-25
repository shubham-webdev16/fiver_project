import React, { useState } from 'react';
import api from '../utils/api';

const Profile = () => {
  const [skills, setSkills] = useState('');

  const updateSkills = async () => {
    await api.put('/users/skills', { skills: skills.split(',') }); // Assume endpoint exists
    alert('Skills updated');
  };

  return (
    <div>
      <h2>Profile</h2>
      <input type="text" placeholder="Skills (comma-separated)" onChange={(e) => setSkills(e.target.value)} />
      <button onClick={updateSkills}>Update</button>
    </div>
  );
};

export default Profile;