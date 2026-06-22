import React from 'react';
import { Play, Star } from 'lucide-react';

/**
 * ShowCard — Poster card for a single TV show with hover overlay and rating badge.
 *
 * @param {Object} props
 * @param {Object} props.show — A TVmaze show object.
 */
const ShowCard = ({ show }) => (
  <div className="group relative rounded-xl overflow-hidden bg-slate-900 cursor-pointer transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/20">
    {/* ── Poster Image ── */}
    <div className="aspect-[2/3] w-full relative overflow-hidden">
      <img
        src={show.image.medium}
        alt={show.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      {/* Hover overlay with Play button */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <button className="bg-indigo-600 text-white w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
          <Play className="w-4 h-4 fill-current" /> Play
        </button>
      </div>

      {/* Rating badge */}
      {show.rating.average && (
        <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-sm text-yellow-400 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-white/10">
          <Star className="w-3 h-3 fill-current" />
          {show.rating.average}
        </div>
      )}
    </div>

    {/* ── Card Info ── */}
    <div className="p-3">
      <h3 className="font-semibold text-white truncate text-sm mb-1">
        {show.name}
      </h3>
      <div className="flex flex-wrap gap-1 text-[10px] text-slate-400">
        {show.genres.slice(0, 2).map((g, i) => (
          <span
            key={i}
            className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300"
          >
            {g}
          </span>
        ))}
        {show.premiered && (
          <span className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">
            {show.premiered.substring(0, 4)}
          </span>
        )}
      </div>
    </div>
  </div>
);

export default ShowCard;
