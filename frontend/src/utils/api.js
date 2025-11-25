import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,  // यह .env से API URL लेता है (जैसे http://localhost:5000)
});

// हर रिक्वेस्ट में JWT टोकन जोड़ने के लिए इंटरसेप्टर
api.interceptors.request.use((config) => {
 const user = JSON.parse(localStorage.getItem('user'));
 const token = user?.token;
  if(token) {
    config.headers.Authorization = `Bearer ${token}`;
 }
  return config;
});

export default api;