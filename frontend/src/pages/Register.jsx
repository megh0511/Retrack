import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserCheck, ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { registerUser } from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '', 
    confirmPassword: '', 
    role: 'READER' 
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    setIsLoading(true);
    try {
      const { confirmPassword, ...userData } = formData;
      await registerUser(userData);
      navigate('/login');
    } catch (err) {
      console.error('Registration error:', err);
      setError('Failed to register. Email or username might already exist.');
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    { name: 'Reader', value: 'READER', icon: <User size={18} />, desc: 'Discover and track books' },
    { name: 'Author', value: 'AUTHOR', icon: <UserCheck size={18} />, desc: 'Share your own stories' },
    { name: 'Publisher', value: 'PUBLISHER', icon: <ShieldCheck size={18} />, desc: 'Manage your book catalog' }
  ];

  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-12">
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
            <h2 className="text-4xl font-extrabold text-slate-900">Start Your Adventure.</h2>
            <p className="text-slate-500 font-medium">Join thousands of readers around the world.</p>
          </div>
        </div>

        <div className="fable-card p-10 bg-white shadow-2xl shadow-blue-100/50 animate-in fade-in slide-in-from-bottom-10 duration-700">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium mb-6">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Username</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="AlexReader"
                    className="fable-input pl-12"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  />
                </div>
              </div>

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
                <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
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

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="fable-input pl-12"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 ml-1">Choose Your Role</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {roles.map((role) => (
                  <button
                    key={role.name}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: role.value })}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all text-center ${
                      formData.role === role.value 
                        ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-100 shadow-md shadow-blue-100' 
                        : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${formData.role === role.value ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 shadow-sm'}`}>
                       {role.icon}
                    </div>
                    <div>
                      <p className={`font-bold text-sm ${formData.role === role.value ? 'text-blue-700' : 'text-slate-700'}`}>{role.name}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{role.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="fable-button-primary w-full py-4 flex items-center justify-center gap-2 text-lg shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <UserCheck size={22} />
              <span>{isLoading ? 'Creating Account...' : 'Create Your Account'}</span>
            </button>
          </form>
        </div>

        <p className="text-center text-slate-500 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-bold hover:underline flex items-center gap-1 inline-flex">
            Login here <ArrowRight size={16} />
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
