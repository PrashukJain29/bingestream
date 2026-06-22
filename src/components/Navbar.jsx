import React from 'react';
import { Search, Menu, Tv } from 'lucide-react';

/**
 * Navbar — Top navigation bar with logo, desktop search, and mobile menu toggle.
 *
 * @param {Object}   props
 * @param {string}   props.searchQuery   — Current search string.
 * @param {Function} props.setSearchQuery — Setter for the search string.
 */
const Navbar = ({ searchQuery, setSearchQuery }) => (
  <>
    <nav
      id="main-navbar"
      className="fixed top-0 w-full z-50 bg-gradient-to-b from-slate-950/90 to-transparent backdrop-blur-sm transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* ── Brand ── */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Tv className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
              BingeStream
            </span>
          </div>

          {/* ── Desktop Search ── */}
          <div className="hidden md:flex flex-1 max-w-md ml-10">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                id="desktop-search"
                type="text"
                placeholder="Search shows..."
                className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-full leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-400 focus:outline-none focus:bg-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 sm:text-sm transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* ── Mobile Menu Button ── */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-btn"
              className="text-slate-300 hover:text-white p-2"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>

    {/* ── Mobile Search (visible only on small screens) ── */}
    <div className="md:hidden px-4 pt-24 pb-4">
      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          id="mobile-search"
          type="text"
          placeholder="Search shows..."
          className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-full bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
    </div>
  </>
);

export default Navbar;
