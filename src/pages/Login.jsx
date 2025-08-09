import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginWithGoogle } from '../redux/authSlice';
import {logout} from '../redux/authSlice'

const Login = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await dispatch(loginWithGoogle());
    } catch (error) {
      console.error('Login Error:', error);
    }
    setLoading(false);
  };
  const handleLogout =  () => {
    dispatch(logout())  
  }

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      {!user ? (
        <button
          onClick={handleLogin}
          disabled={loading}
          className={`bg-blue-500 text-white px-4 py-2 rounded-md ${
            loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'
          }`}
        >
          {loading ? 'Logging in...' : 'Login with Google'}
        </button>
      ) : (
        <div className="text-center mt-4">
          <img
            src={user.photoURL}
            alt="Profile"
            className="w-16 h-16 rounded-full mx-auto mb-2"
          />
          <p className="text-lg font-semibold">{user.displayName}</p>
          <p className="text-gray-600">{user.email}</p>

          <button onClick={handleLogout}>logout</button>
        </div>
      )}
    </div>
  );
};

export default Login;

