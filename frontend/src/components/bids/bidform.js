import React, { useState } from 'react';
import api from '../../utils/api';

const BidForm = ({ jobId }) => {
  const [formData, setFormData] = useState({ amount: '', proposal: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/bids', { ...formData, job: jobId });
      alert('Bid submitted!');
    } catch (err) {
      alert('Failed to submit bid');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="number" placeholder="Bid Amount" onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
      <textarea placeholder="Proposal" onChange={(e) => setFormData({ ...formData, proposal: e.target.value })} />
      <button type="submit">Submit Bid</button>
    </form>
  );
};

export default BidForm;