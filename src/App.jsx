import React, { useState } from 'react';
import {
  Navbar,
  HeroSection,
  GenreTabs,
  ShowCard,
  LoadingSpinner,
  ErrorDisplay,
  EmptyState,
} from './components';
import useShows from './hooks/useShows';

/**
 * App — Root component orchestrating state, layout, and all child components.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { loading, error, genres, filteredShows, featuredShow } = useShows(
    activeTab,
    searchQuery,
  );

  // Whether to display the hero banner (only on default view)
  const showHero = featuredShow && searchQuery === '' && activeTab === 'All';

  // ── Loading state ──
  if (loading) return <LoadingSpinner />;

  // ── Error state ──
  if (error) return <ErrorDisplay message={error} />;

  // ── Main app ──
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {showHero && <HeroSection show={featuredShow} />}

      <main
        id="main-content"
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 ${
          !showHero ? 'pt-32' : 'pt-8'
        }`}
      >
        <GenreTabs
          genres={genres}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {filteredShows.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {filteredShows.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        ) : (
          <EmptyState
            onClearFilters={() => {
              setSearchQuery('');
              setActiveTab('All');
            }}
          />
        )}
      </main>
    </div>
  );
}
