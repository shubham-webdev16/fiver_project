import React, { useState } from 'react';
import api from '../utils/api';

const Portfolio = () => {
  const [file, setFile] = useState(null);

  const uploadPortfolio = async () => {
    const formData = new FormData();
    formData.append('portfolio', file);
    await api.post('/users/portfolio', formData); // Assume endpoint exists
    alert('Uploaded');
  };

  return (
    <div>
      <h2>Portfolio</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadPortfolio}>Upload</button>
    </div>
  );
};

export default Portfolio;