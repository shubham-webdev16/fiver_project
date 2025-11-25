import React from 'react';
import { useSelector } from 'react-redux';
import JobForm from '../components/jobs/jobform';
import JobList from '../components/jobs/jobList';

const Dashboard = () => {
  const { user } = useSelector(state => state.auth);

  return (
    <div>
      <h1>Dashboard</h1>
      {user?.role === 'client' && <JobForm />}
      <JobList />
    </div>
  );
};

export default Dashboard;