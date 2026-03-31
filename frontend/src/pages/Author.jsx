import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Mail, Twitter, Globe, BookOpen, UserCheck, Star, Award, MapPin } from 'lucide-react';
import BookGrid from '../components/BookGrid';

const Author = () => {
  const { id } = useParams();

  // Mock author data
  const author = {
    id: 101,
    name: "Matt Haig",
    bio: "Matt Haig is the number one bestselling author of Reasons to Stay Alive, Notes on a Nervous Planet and six highly acclaimed novels for adults, including How to Stop Time, The Humans and The Radleys. His latest novel is The Midnight Library.",
    location: "Brighton, UK",
    followers: "124.5k",
    booksCount: 18,
    awards: ["Goodreads Choice Award", "British Book Award"],
    image: "https://ui-avatars.com/api/?name=Matt+Haig&background=random&size=200",
    books: [
      { id: 1, title: "The Midnight Library", rating: 4.8, genre: "Fantasy", coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=400" },
      { id: 5, title: "The Humans", rating: 4.6, genre: "Sci-Fi", coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=300&h=400" },
      { id: 6, title: "How to Stop Time", rating: 4.5, genre: "Fiction", coverImage: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=300&h=400" }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto space-y-16 pb-20">
      {/* Author Header */}
      <section className="fable-card p-12 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-10"></div>
        
        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start text-center lg:text-left">
          <div className="w-48 h-48 bg-slate-200 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
            <img src={author.image} alt={author.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-grow space-y-6 max-w-2xl">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">{author.name}</h1>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-slate-500 font-medium">
                <span className="flex items-center gap-1.5"><MapPin size={18} className="text-blue-500" /> {author.location}</span>
                <span className="flex items-center gap-1.5"><Globe size={18} className="text-emerald-500" /> matthaig.com</span>
              </div>
            </div>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              {author.bio}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <button className="fable-button-primary px-8 flex items-center gap-2">
                <UserCheck size={20} />
                <span>Follow Author</span>
              </button>
              <div className="flex gap-2">
                <button className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors"><Mail size={20} /></button>
                <button className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors"><Twitter size={20} /></button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:flex lg:flex-col lg:w-48">
            <div className="bg-slate-50 p-6 rounded-3xl text-center border border-slate-100">
              <p className="text-2xl font-bold text-slate-900">{author.booksCount}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Books</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-3xl text-center border border-blue-100">
              <p className="text-2xl font-bold text-blue-600">{author.followers}</p>
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mt-1">Followers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Author Awards & Achievements */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-8">
           <div className="fable-card p-8 bg-white space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                 <Award size={22} className="text-amber-500" />
                 Notable Awards
              </h3>
              <ul className="space-y-4">
                 {author.awards.map((award, i) => (
                    <li key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                       <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                       <span className="text-sm font-semibold text-slate-700">{award}</span>
                    </li>
                 ))}
              </ul>
           </div>
           
           <div className="fable-card p-8 bg-gradient-to-br from-indigo-600 to-blue-700 text-white space-y-4">
              <h3 className="text-xl font-bold">Author's Quote</h3>
              <p className="italic text-indigo-100 leading-relaxed">
                 "Reading is a way for us to be in a different world without having to go anywhere."
              </p>
           </div>
        </div>

        <div className="md:col-span-2">
           <BookGrid 
             title="Published Works" 
             subtitle={`Explore the complete bibliography of ${author.name}`}
             books={author.books} 
           />
        </div>
      </section>
    </div>
  );
};

export default Author;
