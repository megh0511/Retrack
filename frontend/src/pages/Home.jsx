import React, { useState } from 'react';
import BookGrid from '../components/BookGrid';
import { Search, Sparkles, TrendingUp, Clock, Star } from 'lucide-react';

const Home = () => {
  // Sample data for demonstration
  const trendingBooks = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      rating: 4.8,
      genre: "Fantasy",
      description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
      coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=400"
    },
    {
      id: 2,
      title: "Project Hail Mary",
      author: "Andy Weir",
      rating: 4.9,
      genre: "Sci-Fi",
      description: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.",
      coverImage: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=300&h=400"
    },
    {
      id: 3,
      title: "Lessons in Chemistry",
      author: "Bonnie Garmus",
      rating: 4.7,
      genre: "Fiction",
      description: "Chemist Elizabeth Zott is not your average woman. In fact, Elizabeth Zott would be the first to point out that there is no such thing as an average woman.",
      coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=300&h=400"
    },
    {
      id: 4,
      title: "Atomic Habits",
      author: "James Clear",
      rating: 4.9,
      genre: "Self-Help",
      description: "No matter your goals, Atomic Habits offers a proven framework for improving--every day.",
      coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300&h=400"
    }
  ];

  const categories = [
    "All Genres", "Fiction", "Non-fiction", "Mystery", "Fantasy", "Sci-Fi", "Romance", "History", "Biography"
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12 md:p-20 shadow-xl shadow-blue-100">
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-blue-100 text-sm font-medium mb-6">
            <Sparkles size={16} />
            <span>AI-Powered Recommendations</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.1]">
            Your Next Great Story Starts Here.
          </h1>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-xl">
            Discover thousands of books, track your reading progress, and get personalized suggestions with Retrack.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all shadow-lg shadow-black/10">
              Start Exploring
            </button>
            <button className="px-8 py-4 bg-blue-500/20 text-white font-bold rounded-2xl border border-white/20 backdrop-blur-sm hover:bg-white/10 transition-all">
              Join Community
            </button>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
           <div className="absolute top-20 right-20 w-64 h-80 bg-white/10 backdrop-blur-md rounded-2xl rotate-12 -z-10 animate-pulse"></div>
           <div className="absolute top-40 right-40 w-64 h-80 bg-white/20 backdrop-blur-md rounded-2xl -rotate-6 -z-20"></div>
        </div>
      </section>

      {/* Categories / Filter */}
      <section className="overflow-x-auto no-scrollbar py-2">
        <div className="flex items-center gap-3 min-w-max">
          {categories.map((cat, i) => (
            <button 
              key={cat} 
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                i === 0 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <BookGrid 
        title="Trending Now" 
        subtitle="The most talked about books this week. Join the conversation."
        books={trendingBooks} 
      />

      {/* Personalized Recommendations Placeholder */}
      <section className="bg-slate-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <BotIcon className="text-blue-400" />
            Wait, We've Got Suggestions!
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Tell our AI what you're in the mood for, and we'll scan millions of reviews to find your perfect match.
          </p>
          <button className="fable-button-primary bg-blue-500 hover:bg-blue-400">
            Try AI Discovery
          </button>
        </div>
        <div className="absolute top-1/2 right-20 -translate-y-1/2 opacity-20 hidden lg:block">
           <BotIcon size={200} />
        </div>
      </section>

      {/* Recent Activity / New Arrivals */}
      <BookGrid 
        title="Recently Added" 
        subtitle="Fresh arrivals in our library. Be the first to review them."
        books={[...trendingBooks].reverse()} 
      />
    </div>
  );
};

const BotIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);

export default Home;
