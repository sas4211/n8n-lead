'use client';

import React, { useState, useEffect, useRef } from 'react';
import ReasoningDrawer from '../ReasoningDrawer';
import { 
  Search, 
  Bell, 
  User, 
  Command, 
  Plus, 
  HelpCircle,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';

interface NavbarProps {
  onMenuClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const [showDrawer, setShowDrawer] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const router = useRouter();
  
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  // Sync state with router query parameter
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (router.query.q !== undefined) {
      setSearchQuery(router.query.q as string);
    } else {
      setSearchQuery('');
    }
  }, [router.query.q]);

  // Handle Search Input Change and update URL query params
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    
    // Perform shallow router replace to keep React state intact
    const nextQuery = val ? { ...router.query, q: val } : (() => {
      const { q, ...rest } = router.query;
      return rest;
    })();

    router.replace(
      {
        pathname: router.pathname,
        query: nextQuery,
      },
      undefined,
      { shallow: true }
    );
  };

  // Keyboard shortcut Ctrl+K / Cmd+K to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (window.innerWidth < 768) {
          setIsMobileSearchOpen(true);
          setTimeout(() => mobileSearchInputRef.current?.focus(), 100);
        } else {
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-black/40 backdrop-blur-xl shrink-0">
        <div className="flex h-20 items-center justify-between px-4 md:px-8">
          
          <AnimatePresence mode="wait">
            {!isMobileSearchOpen ? (
              <motion.div 
                key="default-navbar"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center justify-between w-full"
              >
                {/* Left Side: Mobile Hamburger & Desktop Search */}
                <div className="flex flex-1 items-center gap-4">
                  {/* Mobile Hamburger menu */}
                  <button 
                    onClick={onMenuClick}
                    className="p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:text-[#F5C542] md:hidden transition-colors"
                    aria-label="Open menu"
                  >
                    <Menu size={20} />
                  </button>

                  {/* Brand logo/name visible only on mobile inside Navbar */}
                  <div className="flex items-center gap-2 md:hidden">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#F5C542] to-[#FFDF70]">
                      <Sparkles className="text-black" size={16} />
                    </div>
                    <span className="text-lg font-bold text-white">LeadAI</span>
                  </div>

                  {/* Desktop Search Bar (Hidden on Mobile) */}
                  <div className="relative group max-w-md w-full hidden md:block">
                    <div className={cn(
                      "absolute inset-0 bg-gradient-to-r from-[#F5C542]/20 to-transparent rounded-xl transition-opacity duration-300",
                      isSearchFocused ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                    )} />
                    <div className={cn(
                      "relative flex items-center bg-white/5 border transition-all duration-300 rounded-xl px-4 h-11",
                      isSearchFocused ? "border-[#F5C542]/50 shadow-[0_0_15px_rgba(245,197,66,0.1)]" : "border-white/10"
                    )}>
                      <Search size={18} className={cn(
                        "transition-colors duration-300",
                        isSearchFocused ? "text-[#F5C542]" : "text-white/40"
                      )} />
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        placeholder="Search leads, companies, or insights..."
                        onFocus={() => setIsSearchFocused(true)}
                        onBlur={() => setIsSearchFocused(false)}
                        className="ml-3 w-full bg-transparent text-sm text-white placeholder-white/30 focus:outline-none"
                      />
                      <div className="hidden md:flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-white/40 font-medium">
                        <Command size={10} />
                        <span>K</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side: Actions, Search Toggle, Profile */}
                <div className="flex items-center gap-2 md:gap-3 shrink-0">
                  {/* Mobile Search Toggle Button */}
                  <button 
                    onClick={() => {
                      setIsMobileSearchOpen(true);
                      setTimeout(() => mobileSearchInputRef.current?.focus(), 100);
                    }}
                    className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white md:hidden"
                    aria-label="Search"
                  >
                    <Search size={20} />
                  </button>

                  {/* AI Assistant Button (Responsive text) */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowDrawer(true)}
                    className="flex items-center justify-center gap-2 px-3 md:px-4 h-10 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#FFDF70] text-black font-semibold text-sm shadow-[0_0_20px_rgba(245,197,66,0.2)] hover:shadow-[0_0_30px_rgba(245,197,66,0.4)] transition-all"
                  >
                    <Sparkles size={16} />
                    <span className="hidden sm:inline">AI Assistant</span>
                  </motion.button>

                  {/* Actions (Plus/Bell/Help) - Hidden on Mobile */}
                  <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-white/5 rounded-2xl border border-white/10">
                    <NavAction icon={Plus} label="New Lead" />
                    <div className="w-px h-4 bg-white/10 mx-1" />
                    <NavAction icon={Bell} label="Notifications" hasBadge />
                    <NavAction icon={HelpCircle} label="Help" />
                  </div>

                  {/* User Profile */}
                  <div className="flex items-center gap-3 pl-2 md:pl-3 md:border-l md:border-white/10">
                    <div className="text-right hidden lg:block">
                      <p className="text-sm font-semibold text-white">Alex Rivera</p>
                      <p className="text-[10px] text-[#F5C542] font-medium uppercase tracking-wider">Pro Tier</p>
                    </div>
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="h-9 w-9 md:h-10 md:w-10 rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/20 flex items-center justify-center cursor-pointer overflow-hidden hover:ring-2 hover:ring-[#F5C542]/50 transition-all"
                    >
                      <User size={18} className="text-white/60" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Mobile Search Overlay Full-Width */
              <motion.div
                key="mobile-search"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-3 w-full"
              >
                <div className="relative flex items-center bg-white/5 border border-[#F5C542]/50 rounded-xl px-4 h-11 w-full shadow-[0_0_15px_rgba(245,197,66,0.1)]">
                  <Search size={18} className="text-[#F5C542]" />
                  <input
                    ref={mobileSearchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Search leads, companies..."
                    className="ml-3 w-full bg-transparent text-sm text-white placeholder-white/30 focus:outline-none"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => handleSearchChange('')}
                      className="text-white/40 hover:text-white text-xs font-semibold mr-2"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <button
                  onClick={() => setIsMobileSearchOpen(false)}
                  className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white text-sm font-semibold shrink-0"
                >
                  Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </header>

      {/* General Reasoning Drawer */}
      <AnimatePresence>
        {showDrawer && (
          <ReasoningDrawer lead={{}} onClose={() => setShowDrawer(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

const NavAction = ({ icon: Icon, label, hasBadge }: { icon: any, label: string, hasBadge?: boolean }) => (
  <motion.button
    whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
    className="relative p-2 rounded-lg text-white/60 hover:text-white transition-colors group"
    title={label}
  >
    <Icon size={20} />
    {hasBadge && (
      <span className="absolute top-2 right-2 w-2 h-2 bg-[#F5C542] rounded-full ring-2 ring-black" />
    )}
  </motion.button>
);

export default Navbar;
