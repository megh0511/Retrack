import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, BookmarkPlus, ExternalLink } from 'lucide-react';
import { toggleFavorite, checkIsFavorite } from '../services/api';

const BookCard = ({ book }) => {
  const { id, title, author, rating, coverImage, genre, description } = book;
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

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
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

  return (
    <div className="fable-card group overflow-hidden flex flex-col h-full bg-white hover:translate-y-[-4px]">
      {/* Book Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
        <img
          src={coverImage || `https://via.placeholder.com/300x400?text=${encodeURIComponent(title)}`}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button className="p-3 bg-white text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-lg">
            <BookmarkPlus size={20} />
          </button>
          <button 
            onClick={handleToggleFavorite}
            className={`p-3 bg-white ${isFav ? 'text-rose-600 fill-rose-600' : 'text-rose-500'} rounded-full hover:bg-rose-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 shadow-lg`}
          >
            <Heart size={20} fill={isFav ? "currentColor" : "none"} />
          </button>
          <Link
            to={`/book/${id}`}
            className="p-3 bg-white text-slate-700 rounded-full hover:bg-slate-700 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-150 shadow-lg"
          >
            <ExternalLink size={20} />
          </Link>
        </div>
      </div>

      {/* Book Info */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider rounded-md">
            {genre}
          </span>
          <div className="flex items-center gap-1 ml-auto text-amber-500">
            <Star size={14} fill="currentColor" />
            <span className="text-sm font-semibold">{rating}</span>
          </div>
        </div>

        <Link to={`/book/${id}`} className="group/title">
          <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover/title:text-blue-600 transition-colors">
            {title}
          </h3>
        </Link>
        <p className="text-slate-500 text-sm mb-3">by {author}</p>
        
        <p className="text-slate-600 text-sm line-clamp-2 flex-grow mb-4">
          {description}
        </p>

        <Link
          to={`/book/${id}`}
          className="mt-auto w-full fable-button-secondary text-center text-sm py-2.5"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
