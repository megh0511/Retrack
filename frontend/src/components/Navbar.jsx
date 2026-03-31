import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Book, Search, User, List, Heart, LogIn, LogOut } from 'lucide-react';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results or handle search
      console.log('Searching for:', searchQuery);
    }
  };

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-40 backdrop-blur-md bg-white/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-6 transition-transform duration-300">
            <Book size={24} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Retrack
          </span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-grow max-w-xl relative">
          <input
            type="text"
            placeholder="Search books, authors, or genres..."
            className="fable-input pl-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        </form>

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          <Link to="/reading-list" className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" title="Reading List">
            <List size={22} />
          </Link>
          <Link to="/favorites" className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" title="Favorites">
            <Heart size={22} />
          </Link>
          {user ? (
            <>
              <Link to="/profile" className="flex items-center gap-2 p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" title="Profile">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xs">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:block text-sm font-bold">{user.username}</span>
              </Link>
              <button 
                onClick={handleLogout}
                className="ml-2 p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                title="Logout"
              >
                <LogOut size={22} />
              </button>
            </>
          ) : (
            <Link to="/login" className="ml-2 fable-button-primary flex items-center gap-2">
              <LogIn size={18} />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
