import { Routes, Route } from 'react-router-dom';
import Navbar from './components/common/navbar';
import Login from './components/auth/login';
import Register from './components/auth/register';
import Dashboard from './pages/dashboard';
import Profile from './pages/profile';
import Portfolio from './pages/portfolio';
import './app.css';  // यह लाइन जोड़ें

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;