import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../App.css'; // Ensure styles are applied

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post('/api/users/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', username); // Store username for user-specific data
      navigate('/category/electronics');
    } catch (err) {
      alert('Login failed');
    }
  };

  const register = async () => {
    try {
      await axios.post('/api/users/register', { username, password });
      alert('Registration Successful! Now Login.');
      setUsername('');
      setPassword('');
    } catch (err) {
      alert('User already exists or registration failed.');
    }
  };

  return (
    <div className="login-bg" >
      <div className="login-container">
        <h2 className="login-title">Login</h2>
        <div className="login-form">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            className="login-input"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="login-input"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="login-btn" onClick={login}>Login</button>
          <button className="register-btn" onClick={register}>Register</button>
        </div>
        <div
          className="visme_d"
          data-title="Registration form"
          data-url="g7ddqxx0-untitled-projects?fullPage=true"
          data-domain="forms"
          data-full-page="true"
          data-min-height="100vh"
          data-form-id="133190"
        >
        </div>
      </div>
    </div>
  );
}
