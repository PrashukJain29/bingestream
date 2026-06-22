import React from 'react';
import { Tv } from 'lucide-react';

/**
 * EmptyState — Shown when no shows match the current search/filter criteria.
 *
 * @param {Object}   props
 * @param {Function} props.onClearFilters — Callback to reset search & genre filters.
 */
const EmptyState = ({ onClearFilters }) => (
  <div id="empty-state" className="py-20 text-center">
    <Tv className="w-16 h-16 text-slate-600 mx-auto mb-4" />
    <h3 className="text-xl text-slate-300 font-semibold mb-2">
      No shows found
    </h3>
    <p className="text-slate-500">
      Try adjusting your search or selecting a different genre.
    </p>
    <button
      id="clear-filters-btn"
      onClick={onClearFilters}
      className="mt-6 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
    >
      Clear Filters
    </button>
  </div>
);

export default EmptyState;
