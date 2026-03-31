import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Github, Chrome, ArrowRight, BookOpen } from 'lucide-react';
import { loginUser } from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const user = await loginUser(formData);
      console.log('Login successful:', user);
      // You can store the user in local storage or a context here
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/profile');
    } catch (err) {
      console.error('Login error:', err);
      setError('Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-12">
        <div className="text-center space-y-6 animate-in slide-in-from-top-10 duration-500">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:rotate-6 transition-transform">
              <BookOpen size={32} />
            </div>
            <span className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              Retrack
            </span>
          </Link>
          <div className="space-y-2">
            <h2 className="text-4xl font-extrabold text-slate-900">Welcome Back!</h2>
            <p className="text-slate-500 font-medium">Continue your reading journey where you left off.</p>
          </div>
        </div>

        <div className="fable-card p-10 bg-white shadow-2xl shadow-blue-100/50 animate-in fade-in slide-in-from-bottom-10 duration-700">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium mb-6">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  className="fable-input pl-12"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <button type="button" className="text-xs font-bold text-blue-600 hover:text-blue-700">Forgot Password?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="fable-input pl-12"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="fable-button-primary w-full py-4 flex items-center justify-center gap-2 text-lg shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogIn size={22} />
              <span>{isLoading ? 'Logging in...' : 'Login to Retrack'}</span>
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest text-slate-400 bg-white px-4">Or continue with</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors font-bold text-sm">
              <Github size={20} />
              <span>GitHub</span>
            </button>
            <button className="flex items-center justify-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition-colors font-bold text-sm">
              <Chrome size={20} />
              <span>Google</span>
            </button>
          </div>
        </div>

        <p className="text-center text-slate-500 font-medium">
          New to Retrack?{' '}
          <Link to="/register" className="text-blue-600 font-bold hover:underline flex items-center gap-1 inline-flex">
            Create an account <ArrowRight size={16} />
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
