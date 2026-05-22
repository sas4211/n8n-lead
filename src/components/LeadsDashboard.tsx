'use client';

import React, { useState } from 'react';
import KPISection from './kpi/KPISection';
import LeadCard from './LeadCard';
import ReasoningDrawer from './ReasoningDrawer';
import AnalyticsSection from './AnalyticsSection';
import { useAirtableLeads } from '../hooks/useAirtableLeads';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ArrowUpDown, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/router';

const LeadsDashboard: React.FC = () => {
  const { leads, loading, error } = useAirtableLeads();
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [filter, setFilter] = useState('all');
  const router = useRouter();

  // Read search term from next.js router
  const searchQuery = (router.query.q as string || '').toLowerCase().trim();

  // Apply filters
  const filteredLeads = leads.filter(lead => {
    // 1. Tier Tab filter
    const score = Number(lead.ai_score || lead.lead_score) || 0;
    if (filter === 'gold' && score < 8) return false;
    if (filter === 'vetted' && score < 6) return false;

    // 2. Search query filter
    if (searchQuery) {
      const name = (lead.lead_name || lead.name || '').toLowerCase();
      const email = (lead.lead_email || lead.email || '').toLowerCase();
      const company = (lead.company || '').toLowerCase();
      const industry = (lead.industry || '').toLowerCase();
      const reasoning = (lead.ai_reasoning || lead.reasoning_log || '').toLowerCase();

      return (
        name.includes(searchQuery) ||
        email.includes(searchQuery) ||
        company.includes(searchQuery) ||
        industry.includes(searchQuery) ||
        reasoning.includes(searchQuery)
      );
    }

    return true;
  });

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="relative">
        <div className="h-24 w-24 rounded-full border-t-2 border-[#F5C542] animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="text-[#F5C542] animate-pulse" size={32} />
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="p-8 text-rose-400 bg-rose-400/10 rounded-2xl border border-rose-400/20 text-center">
      <h3 className="text-xl font-bold mb-2">System Error</h3>
      <p>Failed to initialize AI Lead Engine. Please verify connection.</p>
    </div>
  );

  return (
    <div className="space-y-12 pb-20">
      {/* Hero & KPIs */}
      <KPISection />

      {/* Analytics Visualization */}
      <AnalyticsSection />

      {/* Leads Management Section */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Opportunities <span className="text-white/20 text-sm font-normal">({filteredLeads.length})</span>
            </h2>
            <p className="text-sm text-white/40">Real-time AI-vetted lead pipeline</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-white/5 rounded-xl border border-white/10">
              {['all', 'gold', 'vetted'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                    filter === f 
                      ? "bg-[#F5C542] text-black shadow-[0_0_10px_rgba(245,197,66,0.2)]" 
                      : "text-white/40 hover:text-white"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all">
              <Filter size={18} />
            </button>
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all">
              <ArrowUpDown size={18} />
            </button>
          </div>
        </div>

        {/* Dynamic Empty State vs List display */}
        {filteredLeads.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 px-4 border border-white/5 bg-white/[0.02] rounded-3xl"
          >
            <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 mb-4 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.02)]">
              <Search size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">No leads matching filters</h3>
            <p className="text-sm text-white/40 text-center max-w-sm mb-6">
              We couldn&apos;t find any opportunities matching &ldquo;{searchQuery || filter}&rdquo; in your current pipeline.
            </p>
            <button
              onClick={() => {
                setFilter('all');
                router.replace({ pathname: router.pathname }, undefined, { shallow: true });
              }}
              className="px-5 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold text-xs tracking-wider uppercase transition-all"
            >
              Reset Search Filters
            </button>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode='popLayout'>
              {filteredLeads.map((lead, index) => (
                <motion.div
                  key={lead.id || index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <LeadCard
                    lead={lead}
                    onClick={() => setSelectedLead(lead)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* AI Reasoning Drawer */}
      <AnimatePresence>
        {selectedLead && (
          <ReasoningDrawer 
            lead={selectedLead} 
            onClose={() => setSelectedLead(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default LeadsDashboard;
