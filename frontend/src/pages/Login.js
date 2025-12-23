
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { signupUser } from '../services/authService';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signUpAsAdmin, setSignUpAsAdmin] = useState(false);
  const [adminKey, setAdminKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        const signupPayload = signUpAsAdmin
          ? { email, password, isAdmin: true, adminKey }
          : { email, password };
        const userData = await signupUser(signupPayload);
        setSuccessMessage(`Account created successfully! Your unique ID is: ${userData.uniqueId}`);
        setTimeout(() => setIsLogin(true), 3000);
      }
    } catch (err) {
      setError(err.response?.data || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='login-container'>
      <div className='login-card'>
        <h2 className='login-title'>{isLogin ? 'Login' : 'Create Account'}</h2>
        {successMessage && (
          <div className='success-message'>{successMessage}</div>
        )}
        {error && <div className='error-message'>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className='form-group'>
            <label htmlFor='email'>Email</label>
            <input
              type='email'
              id='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className='form-group'>
            <label htmlFor='password'>Password</label>
            <input
              type='password'
              id='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {!isLogin && (
            <div style={{ marginBottom: 16, userSelect: 'none' }} className="checkbox-align">
              <input
                type='checkbox'
                id='signUpAsAdmin'
                checked={signUpAsAdmin}
                onChange={() => {
                  setSignUpAsAdmin((prev) => !prev);
                  setAdminKey('');
                }}
              />
              <label htmlFor='signUpAsAdmin'>Sign up as admin</label>
            </div>
          )}
          {!isLogin && signUpAsAdmin && (
            <div className='form-group'>
              <label htmlFor='adminKey' style={{ color: '#8E9196' }}>
                Admin Key
              </label>
              <input
                type='password'
                id='adminKey'
                placeholder='Enter admin key'
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                style={{ borderColor: '#9b87f5' }}
                required={signUpAsAdmin}
              />
            </div>
          )}

          <button type='submit' className='login-button' disabled={loading}>
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <div className='login-footer'>
          {isLogin ? (
            <p>
              Don't have an account?
              <button
                className='toggle-button'
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?
              <button
                className='toggle-button'
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
