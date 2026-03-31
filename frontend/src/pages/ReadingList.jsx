import React, { useState, useEffect } from 'react';
import { BookOpen, Bookmark, CheckCircle, Search, Filter, MoreVertical, Plus, X, Upload } from 'lucide-react';
import BookCard from '../components/BookCard';
import { addBook, getAllBooks } from '../services/api';

const ReadingList = () => {
  const [activeCategory, setActiveCategory] = useState('Currently Reading');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [allBooks, setAllBooks] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publisher: '',
    genre: 'Fiction',
    publicationYear: new Date().getFullYear(),
    description: '',
    coverImage: ''
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const data = await getAllBooks();
      setAllBooks(data);
    } catch (err) {
      console.error('Failed to fetch books:', err);
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await addBook(formData);
      setIsModalOpen(false);
      setFormData({
        title: '',
        author: '',
        publisher: '',
        genre: 'Fiction',
        publicationYear: new Date().getFullYear(),
        description: '',
        coverImage: ''
      });
      fetchBooks();
    } catch (err) {
      console.error('Failed to add book:', err);
      alert('Failed to add book. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    { name: 'Want to Read', icon: <Bookmark size={18} />, count: 12 },
    { name: 'Currently Reading', icon: <BookOpen size={18} />, count: 3 },
    { name: 'Completed', icon: <CheckCircle size={18} />, count: 45 }
  ];

  // Mock data for each category
  const books = [
    { id: 1, title: "The Midnight Library", author: "Matt Haig", rating: 4.8, genre: "Fantasy", description: "Between life and death there is a library...", coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=400" },
    { id: 2, title: "Project Hail Mary", author: "Andy Weir", rating: 4.9, genre: "Sci-Fi", description: "Ryland Grace is the sole survivor...", coverImage: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=300&h=400" },
    { id: 3, title: "Lessons in Chemistry", author: "Bonnie Garmus", rating: 4.7, genre: "Fiction", description: "Chemist Elizabeth Zott is not your average woman...", coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=300&h=400" }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2">My Library</h1>
          <p className="text-slate-500 font-medium">Manage and track all your reading adventures.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="fable-button-primary px-8 flex items-center gap-2 py-4"
        >
          <Plus size={22} />
          <span>Add New Book</span>
        </button>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filter */}
        <aside className="lg:w-72 space-y-8">
          <div className="fable-card p-6 bg-white space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Categories</h3>
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all ${
                  activeCategory === cat.name ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {cat.icon}
                  <span className="font-bold">{cat.name}</span>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                  activeCategory === cat.name ? 'bg-white/20' : 'bg-slate-100'
                }`}>{cat.count}</span>
              </button>
            ))}
          </div>

          <div className="fable-card p-8 bg-slate-900 text-white space-y-6">
             <h3 className="text-xl font-bold">2024 Reading Goal</h3>
             <div className="space-y-4">
                <div className="flex justify-between items-end">
                   <p className="text-3xl font-black">12/25</p>
                   <p className="text-sm text-slate-400 font-bold uppercase tracking-wider">Books</p>
                </div>
                <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                   <div className="bg-blue-500 h-full w-[48%]"></div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">You're 2 books ahead of schedule. Keep it up!</p>
             </div>
          </div>
        </aside>

        {/* Book List Content */}
        <main className="flex-grow space-y-8">
           <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex-grow w-full relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search in library..." 
                   className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                 />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                 <button className="flex-grow sm:flex-grow-0 p-2.5 bg-slate-50 text-slate-600 rounded-2xl border border-slate-100 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                    <Filter size={18} />
                    <span className="text-sm font-bold">Filter</span>
                 </button>
                 <button className="p-2.5 bg-slate-50 text-slate-600 rounded-2xl border border-slate-100 hover:bg-slate-100 transition-colors">
                    <MoreVertical size={18} />
                 </button>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {(allBooks.length > 0 ? allBooks : books).map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
              {/* Empty placeholder for adding more */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="fable-card border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center p-12 text-slate-400 hover:border-blue-400 hover:text-blue-600 transition-all group"
              >
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-all mb-4">
                    <Plus size={32} />
                 </div>
                 <p className="font-bold text-lg">Add New Book</p>
                 <p className="text-sm">Expand your library</p>
              </button>
           </div>
        </main>
      </div>

      {/* Add Book Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Add New Book</h2>
                <p className="text-slate-500 text-sm">Enter the book details to add it to the platform.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleAddBook} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Book Title</label>
                  <input 
                    type="text" required placeholder="e.g. The Great Gatsby" className="fable-input"
                    value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Author Name</label>
                  <input 
                    type="text" required placeholder="e.g. F. Scott Fitzgerald" className="fable-input"
                    value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Genre</label>
                  <select 
                    className="fable-input"
                    value={formData.genre} onChange={(e) => setFormData({...formData, genre: e.target.value})}
                  >
                    <option>Fiction</option>
                    <option>Non-Fiction</option>
                    <option>Fantasy</option>
                    <option>Sci-Fi</option>
                    <option>Mystery</option>
                    <option>Biography</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Publication Year</label>
                  <input 
                    type="number" required className="fable-input"
                    value={formData.publicationYear} onChange={(e) => setFormData({...formData, publicationYear: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Cover Image URL</label>
                <div className="flex gap-4">
                  <div className="flex-grow">
                    <input 
                      type="url" placeholder="https://example.com/image.jpg" className="fable-input"
                      value={formData.coverImage} onChange={(e) => setFormData({...formData, coverImage: e.target.value})}
                    />
                  </div>
                  <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center overflow-hidden">
                    {formData.coverImage ? <img src={formData.coverImage} className="w-full h-full object-cover" alt="preview" /> : <Upload size={20} className="text-slate-300" />}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Description</label>
                <textarea 
                  rows="4" required placeholder="Write a short summary..." className="fable-input resize-none"
                  value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="fable-button-secondary flex-grow py-4">Cancel</button>
                <button type="submit" disabled={isLoading} className="fable-button-primary flex-grow py-4 shadow-lg shadow-blue-200 disabled:opacity-50">
                  {isLoading ? 'Adding Book...' : 'Save Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReadingList;
