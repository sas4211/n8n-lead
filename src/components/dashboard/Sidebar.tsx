'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  PieChart,
  FileText,
  TrendingUp,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useRouter } from 'next/router';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Leads', href: '/leads', icon: Users },
  { name: 'Pipeline', href: '/pipeline', icon: TrendingUp },
  { name: 'AI Insights', href: '/ai-insights', icon: Sparkles },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen = false, onMobileClose }) => {
  const [open, setOpen] = useState(true);
  const router = useRouter();
  const pathname = router.pathname;

  // Mobile drawer is always fully expanded visually
  const isExpanded = open || isMobileOpen;

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={cn(
          "h-screen bg-black/40 backdrop-blur-xl border-r border-white/5 flex flex-col transition-all duration-300 ease-in-out z-50",
          // Mobile responsive placement
          "fixed inset-y-0 left-0 md:relative md:flex md:translate-x-0",
          isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0",
          // Desktop sizing
          open ? "md:w-64" : "md:w-20"
        )}
        initial={false}
      >
        {/* Desktop Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="absolute -right-3 top-20 z-50 hidden md:flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#1A1A1A] text-white shadow-lg hover:scale-110 transition-transform"
        >
          {open ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>

        {/* Brand Section */}
        <div className="flex h-20 items-center justify-between px-6 overflow-hidden shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5C542] to-[#FFDF70] shadow-[0_0_20px_rgba(245,197,66,0.3)]">
              <Sparkles className="text-black" size={20} />
            </div>
            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent"
                >
                  LeadAI
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Close Button */}
          {isMobileOpen && (
            <button 
              onClick={onMobileClose}
              className="p-1 rounded-lg hover:bg-white/5 text-white/40 hover:text-white md:hidden"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto scrollbar-hide">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onMobileClose} // Close drawer when link clicked
                className={cn(
                  "group relative flex items-center h-12 rounded-xl transition-all duration-200 overflow-hidden",
                  isActive 
                    ? "bg-white/5 text-[#F5C542]" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute left-0 w-1 h-6 bg-[#F5C542] rounded-r-full"
                  />
                )}

                <div className={cn(
                  "flex items-center w-full px-3",
                  !isExpanded && "justify-center"
                )}>
                  <Icon size={20} className={cn(
                    "shrink-0 transition-transform duration-200",
                    isActive ? "scale-110" : "group-hover:scale-110"
                  )} />
                  
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="ml-3 text-sm font-medium whitespace-nowrap"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#F5C542]/0 to-[#F5C542]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            );
          })}
        </nav>

        {/* Footer / User Profile Small */}
        <div className="p-4 border-t border-white/5 shrink-0">
          <div className={cn(
            "flex items-center rounded-xl p-2 bg-white/5 border border-white/10",
            !isExpanded && "justify-center"
          )}>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-zinc-400 to-zinc-600 border border-white/20" />
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="ml-3 overflow-hidden"
              >
                <p className="text-xs font-semibold text-white truncate">Premium User</p>
                <p className="text-[10px] text-white/40 truncate">Enterprise Plan</p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
