import React, { useState } from 'react'
import { login } from './sevices/apicall';
import { useNavigate, Link } from 'react-router-dom';

function Login({ fun }) {
  const navigate = useNavigate();  
  const [user, setUser] = useState({
    username: '',
    password: ''
  });

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const res = await login(user);
      let t = res.data.access;
      let r = res.data.refresh;  
      localStorage.setItem("Token", t);
      localStorage.setItem("RefreshToken", r);
      fun();
      console.log(localStorage.getItem("Token"));
      navigate('/');
      alert('Login successfully');
    } catch (error) {
      console.error(error);
      alert('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="card border-0 shadow-lg auth-card">
        <div className="text-center mb-4">
          <h2 className="fw-extrabold mb-1">Welcome Back</h2>
          <p className="text-muted">Sign in to your Cookbook account</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your username"
              value={user.username}
              onChange={(e)=>
                setUser({...user, username: e.target.value})
              }
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={user.password}
              onChange={(e)=>
                setUser({...user, password: e.target.value})
              }
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <div className="text-center mt-4">
          <span className="text-muted small">Don't have an account? </span>
          <Link to="/register" className="text-primary fw-bold text-decoration-none small">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login
