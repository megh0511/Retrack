import React from 'react';
import { Heart, Filter, Grid, List as ListIcon } from 'lucide-react';
import BookGrid from '../components/BookGrid';

const Favorites = () => {
  // Mock favorites data
  const favoriteBooks = [
    { id: 1, title: "The Midnight Library", author: "Matt Haig", rating: 4.8, genre: "Fantasy", description: "Between life and death there is a library...", coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=400" },
    { id: 2, title: "Project Hail Mary", author: "Andy Weir", rating: 4.9, genre: "Sci-Fi", description: "Ryland Grace is the sole survivor...", coverImage: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=300&h=400" },
    { id: 3, title: "Lessons in Chemistry", author: "Bonnie Garmus", rating: 4.7, genre: "Fiction", description: "Chemist Elizabeth Zott is not your average woman...", coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=300&h=400" },
    { id: 4, title: "Atomic Habits", author: "James Clear", rating: 4.9, genre: "Self-Help", description: "No matter your goals, Atomic Habits offers a proven framework...", coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300&h=400" }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2 flex items-center justify-center md:justify-start gap-4">
            <Heart size={48} className="text-rose-500 fill-rose-500" />
            Favorites
          </h1>
          <p className="text-slate-500 font-medium">Your most beloved books, all in one place.</p>
        </div>
        
        <div className="flex gap-4 items-center p-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
           <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 transition-colors"><Filter size={20} /></button>
           <div className="w-px h-8 bg-slate-100"></div>
           <button className="p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100"><Grid size={20} /></button>
           <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 transition-colors"><ListIcon size={20} /></button>
        </div>
      </header>

      {favoriteBooks.length > 0 ? (
        <BookGrid 
          title="Curated Favorites" 
          subtitle="Books that left a mark on your heart."
          books={favoriteBooks} 
        />
      ) : (
        <section className="fable-card p-20 flex flex-col items-center justify-center text-center space-y-6 bg-white">
           <div className="w-24 h-24 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center animate-bounce">
              <Heart size={48} />
           </div>
           <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">Your heart list is empty</h3>
              <p className="text-slate-500 max-w-sm">Start exploring books and tap the heart icon to save them to your favorites!</p>
           </div>
           <button className="fable-button-primary px-10 py-4">Explore Books</button>
        </section>
      )}

      {/* Recommended for you based on favorites */}
      <section className="bg-slate-50 p-12 rounded-[2.5rem] border border-slate-100 space-y-12">
         <div className="flex flex-col md:flex-row items-end justify-between gap-4">
            <div>
               <h2 className="text-3xl font-bold text-slate-900 mb-2">Inspired by your favorites</h2>
               <p className="text-slate-500">Based on the books you love, we think you'll enjoy these.</p>
            </div>
            <button className="text-blue-600 font-bold hover:underline">See recommendations</button>
         </div>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 opacity-60">
            {/* Minimal book previews */}
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-4">
                 <div className="aspect-[3/4] bg-slate-200 rounded-2xl animate-pulse"></div>
                 <div className="h-4 bg-slate-200 rounded-full w-3/4"></div>
                 <div className="h-4 bg-slate-200 rounded-full w-1/2"></div>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default Favorites;
