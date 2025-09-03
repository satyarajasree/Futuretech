import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  // Get current path without leading slash
  const currentPath = location.pathname.substring(1) || 'home';

  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-600 to-indigo-500 flex items-center justify-center text-white font-bold">R</div>
          <div>
            <div className="text-lg font-semibold">Rajasree Future Tech</div>
            <div className="text-xs text-slate-500">Enterprise IT · Cloud · Data · Security</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((n) => (
            <Link
              key={n.id}
              to={`/${n.id === 'home' ? '' : n.id}`}
              className={`text-sm font-medium transition-colors ${
                currentPath === n.id 
                  ? 'text-sky-600' 
                  : 'text-slate-700 hover:text-sky-600'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden md:inline-block px-4 py-2 rounded-md border border-slate-200 text-sm hover:bg-slate-50 transition-colors">Contact</Link>
          <Link to="/contact" className="hidden md:inline-flex items-center px-4 py-2 rounded-md bg-sky-600 text-white text-sm shadow hover:brightness-95 transition-colors">Get a Quote</Link>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="px-6 py-4 flex flex-col gap-4">
            {NAV_ITEMS.map((n) => (
              <Link
                key={n.id}
                to={`/${n.id === 'home' ? '' : n.id}`}
                className={`py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  currentPath === n.id 
                    ? 'bg-sky-50 text-sky-600' 
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {n.label}
              </Link>
            ))}
            
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
              <Link
                to="/contact"
                className="py-2 px-4 rounded-md border border-slate-200 text-sm text-center hover:bg-slate-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                to="/contact"
                className="py-2 px-4 rounded-md bg-sky-600 text-white text-sm text-center shadow hover:brightness-95 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;