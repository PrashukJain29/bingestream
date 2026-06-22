import React from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * GenreTabs — Horizontal pill-style genre filter tabs.
 *
 * @param {Object}   props
 * @param {string[]} props.genres    — List of genre labels (first is always "All").
 * @param {string}   props.activeTab — Currently selected genre.
 * @param {Function} props.setActiveTab — Setter for the active genre.
 */
const GenreTabs = ({ genres, activeTab, setActiveTab }) => (
  <div id="genre-tabs" className="mb-10">
    {/* Section heading */}
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-2xl font-bold text-white flex items-center gap-2">
        Recommended for you
        <ChevronRight className="w-5 h-5 text-indigo-400" />
      </h2>
    </div>

    {/* Scrollable tab row */}
    <div className="flex overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-3">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => setActiveTab(genre)}
          className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            activeTab === genre
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  </div>
);

export default GenreTabs;
