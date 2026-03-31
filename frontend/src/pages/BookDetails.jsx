import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, BookmarkPlus, Share2, MessageSquare, ChevronRight, User, Calendar, BookOpen, Layers } from 'lucide-react';
import RatingStars from '../components/RatingStars';
import { toggleFavorite, checkIsFavorite } from '../services/api';

const BookDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('description');
  const [isFav, setIsFav] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user && id) {
      checkFavStatus();
    }
  }, [id]);

  const checkFavStatus = async () => {
    try {
      const status = await checkIsFavorite(user.id, id);
      setIsFav(status);
    } catch (err) {
      console.error('Failed to check fav status:', err);
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      alert('Please login to favorite books!');
      return;
    }
    try {
      await toggleFavorite({ userId: user.id, bookId: id });
      setIsFav(!isFav);
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    }
  };

  // Mock book data
  const book = {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    authorId: 101,
    rating: 4.8,
    reviewsCount: 1240,
    genre: "Fantasy / Contemporary",
    publisher: "Viking",
    publicationYear: 2020,
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices . . . Would you have done anything different, if you had the chance to undo your regrets? A novel about all the choices that go into a life well lived.",
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600&h=800",
    reviews: [
      { id: 1, user: "Sarah J.", rating: 5, comment: "Absolutely life-changing. It made me look at my own choices differently.", date: "2024-03-10" },
      { id: 2, user: "Michael R.", rating: 4, comment: "Beautifully written, though a bit repetitive in the middle.", date: "2024-02-28" }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="hover:text-blue-600 transition-colors cursor-pointer">{book.genre.split(' / ')[0]}</span>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium truncate">{book.title}</span>
      </nav>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-start">
        {/* Left: Book Cover */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="fable-card p-4 bg-white shadow-xl shadow-blue-100/50">
            <img 
              src={book.coverImage} 
              alt={book.title} 
              className="w-full rounded-xl object-cover shadow-2xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="fable-button-primary w-full flex items-center justify-center gap-2 py-3.5">
              <BookmarkPlus size={20} />
              <span>Add to List</span>
            </button>
            <button 
              onClick={handleToggleFavorite}
              className={`fable-button-secondary w-full flex items-center justify-center gap-2 py-3.5 border border-slate-200 ${isFav ? 'bg-rose-50 text-rose-600' : 'text-slate-600'}`}
            >
              <Heart size={20} className={isFav ? 'fill-rose-600' : 'text-rose-500'} />
              <span>{isFav ? 'Favorited' : 'Favorite'}</span>
            </button>
          </div>
        </div>

        {/* Right: Book Info */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-lg">
                {book.genre}
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider rounded-lg">
                Hardcover
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              {book.title}
            </h1>
            
            <div className="flex items-center gap-6">
              <Link to={`/author/${book.authorId}`} className="flex items-center gap-3 group">
                <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                   <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(book.author)}&background=random`} alt={book.author} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Written by</p>
                  <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{book.author}</p>
                </div>
              </Link>
              <div className="w-px h-10 bg-slate-200"></div>
              <div>
                <RatingStars rating={book.rating} size={20} />
                <p className="text-sm text-slate-500 mt-1">{book.reviewsCount} verified reviews</p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Layers size={20} /></div>
              <div><p className="text-xs text-slate-500">Publisher</p><p className="font-bold text-sm">{book.publisher}</p></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Calendar size={20} /></div>
              <div><p className="text-xs text-slate-500">Year</p><p className="font-bold text-sm">{book.publicationYear}</p></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><BookOpen size={20} /></div>
              <div><p className="text-xs text-slate-500">Pages</p><p className="font-bold text-sm">304 pages</p></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-50 text-rose-600 rounded-lg"><Share2 size={20} /></div>
              <div><p className="text-xs text-slate-500">Language</p><p className="font-bold text-sm">English</p></div>
            </div>
          </div>

          {/* Tabs */}
          <div className="space-y-6">
            <div className="flex border-b border-slate-200">
              {['description', 'reviews', 'details'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all relative ${
                    activeTab === tab ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {activeTab === 'description' && (
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 text-lg leading-relaxed">{book.description}</p>
                </div>
              )}
              
              {activeTab === 'reviews' && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">Community Reviews</h3>
                    <button className="fable-button-primary px-6">Write a Review</button>
                  </div>
                  <div className="grid gap-6">
                    {book.reviews.map((rev) => (
                      <div key={rev.id} className="fable-card p-6 bg-white">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                              <User size={20} />
                            </div>
                            <div>
                              <p className="font-bold">{rev.user}</p>
                              <p className="text-xs text-slate-400">{rev.date}</p>
                            </div>
                          </div>
                          <RatingStars rating={rev.rating} size={14} />
                        </div>
                        <p className="text-slate-600">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-900 border-b pb-2">Technical Details</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between"><span className="text-slate-500">ISBN-13</span><span className="font-medium">978-0525559474</span></li>
                      <li className="flex justify-between"><span className="text-slate-500">Dimensions</span><span className="font-medium">5.5 x 1 x 8.2 inches</span></li>
                      <li className="flex justify-between"><span className="text-slate-500">Format</span><span className="font-medium">Hardcover</span></li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
