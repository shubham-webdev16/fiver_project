import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import api from '../../utils/api';

const socket = io(process.env.REACT_APP_API_URL);

const Chat = ({ contractId }) => {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    socket.emit('joinRoom', { room: contractId });
    const fetchMessages = async () => {
      const res = await api.get(`/messages/${contractId}`);
      setMessages(res.data);
    };
    fetchMessages();

    socket.on('message', (msg) => setMessages(prev => [...prev, msg]));
  }, [contractId]);

  const sendMessage = () => {
    socket.emit('sendMessage', { room: contractId, message });
    setMessage('');
  };

  return (
    <div>
      <div>
        {messages.map((msg, idx) => <p key={idx}>{msg.sender.name}: {msg.content}</p>)}
      </div>
      <input value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;