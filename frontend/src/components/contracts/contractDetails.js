import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../utils/api';
import Chat from '../messages/chat';

const ContractDetails = () => {
  const { id } = useParams();
  const [contract, setContract] = useState(null);

  useEffect(() => {
    const fetchContract = async () => {
      const res = await api.get(`/contracts/${id}`);
      setContract(res.data);
    };
    fetchContract();
  }, [id]);

  if (!contract) return <div>Loading...</div>;

  return (
    <div>
      <h2>Contract for {contract.job.title}</h2>
      <Chat contractId={id} />
    </div>
  );
};

export default ContractDetails;