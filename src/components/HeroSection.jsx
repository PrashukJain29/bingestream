import React from 'react';
import { Play, Info, Star } from 'lucide-react';

/**
 * HeroSection — Full-width hero banner showcasing the featured (top-rated) show.
 *
 * @param {Object} props
 * @param {Object} props.show — A TVmaze show object for the featured show.
 */
const HeroSection = ({ show }) => {
  if (!show) return null;

  return (
    <div
      id="hero-section"
      className="relative w-full h-[70vh] min-h-[500px] flex items-end pb-12 sm:pb-24 pt-32"
    >
      {/* ── Background Image with Gradients ── */}
      <div className="absolute inset-0 z-0">
        <img
          src={show.image.original || show.image.medium}
          alt={show.name}
          className="w-full h-full object-cover object-top opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
      </div>

      {/* ── Hero Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl animate-fade-in-up">
          {/* Badges */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-600 text-white uppercase tracking-wider">
              Top Rated
            </span>
            <div className="flex items-center text-yellow-400 text-sm font-semibold">
              <Star className="w-4 h-4 fill-current mr-1" />
              {show.rating.average} / 10
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-4 leading-tight drop-shadow-lg">
            {show.name}
          </h1>

          {/* Summary */}
          <p
            className="text-slate-300 text-lg mb-8 line-clamp-3 md:line-clamp-4 max-w-xl text-shadow-sm"
            dangerouslySetInnerHTML={{ __html: show.summary }}
          />

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              id="hero-watch-btn"
              className="flex items-center gap-2 bg-white text-slate-950 px-6 py-3 rounded-lg font-bold hover:bg-indigo-50 transition-colors shadow-lg shadow-white/10 group"
            >
              <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
              Watch Now
            </button>
            <button
              id="hero-info-btn"
              className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-md text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-700 transition-colors border border-slate-600"
            >
              <Info className="w-5 h-5" />
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
