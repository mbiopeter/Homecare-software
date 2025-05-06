import React, { useState } from 'react';
import auth from "../assets/auth.jpg";
import axios from 'axios';
import { url } from '../../const/url';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const[error,setError] = useState();
  const[errorMessage,setErrorMessage] = useState('');
  const[loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = {email:username,password};
      const response = await axios.post('/auth/authenticate', user);
      if (response) {
          localStorage.setItem('token', response.data.token);
          navigate('/');
      }
      } catch (error) {
        setErrorMessage(error.response?.data?.message || 'An error occurred');
        setError(true);
        setTimeout(() => {
            setError(false);
        }, 5000);
    }finally{
      setLoading(false);
    }

  };

  return (
    <div className="flex h-screen w-full">
      {/* Background Image Section */}
      <div className="hidden md:block md:w-2/3 relative">
        <div className="absolute inset-0 bg-blue-900/50"></div>
        <img 
          src={auth} 
          alt="Doctor with patient" 
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-8 left-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Healthcare at your fingertips</h2>
          <p className="text-xl">Streamlined care management platform for providers and patients</p>
        </div>
      </div>
      
      {/* Login Form Section */}
      <div className="w-full md:w-1/3 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <svg viewBox="0 0 100 30" className="h-12 w-auto text-blue-600">
                <path 
                  d="M10,20 Q25,5 40,20 T70,20" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="4"
                />
                <circle cx="85" cy="15" r="10" fill="currentColor" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Health CareGivers</h1>
            <p className="text-gray-600 mt-1">Home Care Software</p>
            <p className="text-blue-600 font-medium mt-4">Sign in to access your portal</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                  Forgot your password?
                </a>
              </div>
            </div>
            <div className='w-full flex items-center justify-center'>
              <span className='text-[13px] font-bold text-center text-[#b80000]'>{error && errorMessage}</span>
            </div>
            <div>
              <button
                type="submit"
                className="w-full mt-2  bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer transition duration-200 font-medium">
                {loading ? <CircularProgress color="white" size={15} /> :'Sign in'}
              </button>
            </div>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                Contact your administrator
              </a>
            </p>
            <p className="text-xs text-gray-500 mt-4">
              © 2025 Health CareGivers Software. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
