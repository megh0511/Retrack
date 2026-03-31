import React, { useState, useEffect } from 'react';
import { User, Settings, LogOut, Shield, Mail, Calendar, BookOpen, Star, Heart, Clock, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { getUserFavorites, getAllBooks } from '../services/api';
import BookCard from '../components/BookCard';

const Profile = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [newPage, setNewPage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      fetchFavorites(parsedUser.id);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchFavorites = async (userId) => {
    try {
      const favs = await getUserFavorites(userId);
      const allBooks = await getAllBooks();
      // Map favorite book IDs to actual book objects
      const favBooks = allBooks.filter(book => favs.some(f => f.bookId === book.id));
      setFavorites(favBooks);
    } catch (err) {
      console.error('Failed to fetch favorites:', err);
    }
  };

  const handleUpdateProgress = (book) => {
    setSelectedBook(book);
    setNewPage(book.currentPage);
    setIsUpdateModalOpen(true);
  };

  const saveProgress = () => {
    // In a real app, call backend API here
    console.log(`Saving progress for ${selectedBook.title}: page ${newPage}`);
    setIsUpdateModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  // Mock stats for display
  const stats = {
    booksRead: 12,
    pagesRead: 3450,
    reviewsCount: 8,
    favoritesCount: 15
  };

  const readingProgress = [
    { id: 1, title: "The Midnight Library", progress: 75, total: 304, currentPage: 228 },
    { id: 2, title: "Atomic Habits", progress: 40, total: 280, currentPage: 112 }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      {/* Profile Header */}
      <section className="fable-card p-12 bg-white relative overflow-hidden">
        <div className="flex flex-col md:flex-row gap-12 items-center md:items-start text-center md:text-left">
          <div className="w-32 h-32 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center border-4 border-white shadow-xl">
            <User size={64} />
          </div>
          
          <div className="flex-grow space-y-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-extrabold text-slate-900">{user.username}</h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-500 text-sm font-medium">
                <span className="flex items-center gap-1.5"><Mail size={16} /> {user.email}</span>
                <span className="flex items-center gap-1.5"><Calendar size={16} /> Joined March 2026</span>
                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs font-bold uppercase tracking-wider">{user.role}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <button className="fable-button-primary px-8 flex items-center gap-2">
                <Settings size={20} />
                <span>Edit Profile</span>
              </button>
              <button 
                onClick={handleLogout}
                className="fable-button-secondary px-8 flex items-center gap-2 border border-slate-200"
              >
                <LogOut size={20} className="text-rose-500" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-6 rounded-3xl text-center border border-slate-100">
              <p className="text-2xl font-bold text-slate-900">{stats.booksRead}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Books Read</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-3xl text-center border border-blue-100">
              <p className="text-2xl font-bold text-blue-600">{stats.reviewsCount}</p>
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mt-1">Reviews</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="fable-card p-6 bg-white space-y-2">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Account</h3>
            <button 
              onClick={() => setActiveSection('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${
                activeSection === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Shield size={20} />
              <span className="font-bold">Overview</span>
            </button>
            <button 
              onClick={() => setActiveSection('favorites')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${
                activeSection === 'favorites' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart size={20} />
              <span className="font-bold">Favorites</span>
            </button>
            <button 
              onClick={() => setActiveSection('history')}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${
                activeSection === 'history' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Clock size={20} />
              <span className="font-bold">Reading History</span>
            </button>
          </div>
          
          <div className="fable-card p-8 bg-gradient-to-br from-blue-600 to-indigo-700 text-white space-y-6">
            <h3 className="text-xl font-bold">Reading Level</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span>Book Worm</span>
                <span>Level 12</span>
              </div>
              <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
                <div className="bg-white h-full w-[65%]"></div>
              </div>
              <p className="text-xs text-blue-100 font-medium">850 XP more to reach 'Bibliophile'</p>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-12">
          {activeSection === 'overview' && (
            <div className="space-y-12">
              {/* Current Progress */}
              <section className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">Current Progress</h2>
                  <Link to="/reading-list" className="text-blue-600 font-bold text-sm hover:underline">View All</Link>
                </div>
                
                <div className="grid gap-6">
                  {readingProgress.map((book) => (
                    <div key={book.id} className="fable-card p-8 bg-white flex flex-col md:flex-row gap-8 items-center">
                      <div className="w-20 h-28 bg-slate-100 rounded-xl overflow-hidden shrink-0 shadow-md">
                        <img src={`https://via.placeholder.com/100x140?text=${encodeURIComponent(book.title)}`} alt={book.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow space-y-4 w-full">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xl font-extrabold text-slate-900">{book.title}</h4>
                            <p className="text-sm text-slate-500">Currently Reading</p>
                          </div>
                          <p className="text-2xl font-black text-blue-600">{book.progress}%</p>
                        </div>
                        <div className="space-y-2">
                          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${book.progress}%` }}></div>
                          </div>
                          <p className="text-xs font-bold text-slate-400 text-right">Page {book.currentPage} of {book.total}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleUpdateProgress(book)}
                        className="fable-button-primary px-6 whitespace-nowrap"
                      >
                        Update
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Recent Achievements */}
              <section className="space-y-8">
                <h2 className="text-2xl font-bold text-slate-900">Recent Achievements</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="fable-card p-6 flex items-center gap-6 border-l-4 border-amber-400">
                      <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center shrink-0">
                         <Star size={28} />
                      </div>
                      <div>
                         <p className="font-bold text-slate-900">Consistency King</p>
                         <p className="text-xs text-slate-500">Read 7 days in a row</p>
                      </div>
                   </div>
                   <div className="fable-card p-6 flex items-center gap-6 border-l-4 border-emerald-400">
                      <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center shrink-0">
                         <BookOpen size={28} />
                      </div>
                      <div>
                         <p className="font-bold text-slate-900">Speed Reader</p>
                         <p className="text-xs text-slate-500">Finished a book in 2 days</p>
                      </div>
                   </div>
                </div>
              </section>
            </div>
          )}

          {activeSection === 'favorites' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">My Favorites</h2>
                <span className="text-sm font-bold text-slate-400">{favorites.length} Books</span>
              </div>
              
              {favorites.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {favorites.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              ) : (
                <div className="fable-card p-20 text-center space-y-4 bg-white">
                  <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto">
                    <Heart size={32} />
                  </div>
                  <p className="text-slate-500 font-medium">You haven't added any favorites yet.</p>
                  <Link to="/" className="fable-button-primary inline-block">Explore Books</Link>
                </div>
              )}
            </div>
          )}

          {activeSection === 'history' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-900">Reading History</h2>
              <div className="fable-card p-20 text-center space-y-4 bg-white">
                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <Clock size={32} />
                </div>
                <p className="text-slate-500 font-medium">Your reading history is currently empty.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Update Progress Modal */}
      {isUpdateModalOpen && selectedBook && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Update Progress</h2>
                <p className="text-slate-500 text-sm">{selectedBook.title}</p>
              </div>
              <button onClick={() => setIsUpdateModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-700">Current Page</label>
                  <span className="text-sm font-bold text-blue-600">{newPage} / {selectedBook.total}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max={selectedBook.total} 
                  value={newPage}
                  onChange={(e) => setNewPage(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex gap-4">
                  <input 
                    type="number" 
                    value={newPage}
                    onChange={(e) => setNewPage(Math.min(selectedBook.total, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="fable-input text-center font-bold"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setIsUpdateModalOpen(false)} className="fable-button-secondary flex-grow py-4">Cancel</button>
                <button onClick={saveProgress} className="fable-button-primary flex-grow py-4 shadow-lg shadow-blue-200">
                  Save Progress
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
