'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Mail, 
  ArrowUpRight, 
  BadgeCheck, 
  TrendingUp, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LeadCardProps {
  lead: any;
  onClick: () => void;
}

const LeadCard: React.FC<LeadCardProps> = ({ lead, onClick }) => {
  const score = Number(lead.ai_score) || 0;
  const normalizedScore = Math.min(Math.max(score * 10, 0), 100); // Assuming 0-10 scale for current score
  
  const getQuality = (s: number) => {
    if (s >= 80) return { label: 'Gold Tier', color: 'text-[#F5C542]', bg: 'bg-[#F5C542]/10', border: 'border-[#F5C542]/20', glow: 'shadow-[0_0_15px_rgba(245,197,66,0.2)]' };
    if (s >= 60) return { label: 'Silver Tier', color: 'text-zinc-300', bg: 'bg-white/5', border: 'border-white/10', glow: '' };
    return { label: 'Qualified', color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/20', glow: '' };
  };

  const quality = getQuality(normalizedScore);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-2xl border bg-black/40 p-5 backdrop-blur-xl transition-all duration-300",
        quality.border,
        quality.glow
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:border-[#F5C542]/50 transition-colors">
              <Building2 size={24} className="text-white/60 group-hover:text-[#F5C542] transition-colors" />
            </div>
            {normalizedScore >= 80 && (
              <div className="absolute -right-1 -top-1 p-1 bg-[#F5C542] rounded-full text-black">
                <Sparkles size={10} />
              </div>
            )}
          </div>
          <div>
            <h4 className="text-lg font-bold text-white group-hover:text-[#F5C542] transition-colors truncate max-w-[180px]">
              {lead.lead_name || lead.name || "Acme Corp"}
            </h4>
            <div className="flex items-center gap-1.5 text-sm text-white/40">
              <Mail size={14} />
              <span className="truncate max-w-[150px]">{lead.lead_email || lead.email || "contact@acme.com"}</span>
            </div>
          </div>
        </div>

        {/* Circular Score Ring */}
        <div className="relative h-16 w-16">
          <svg className="h-full w-full" viewBox="0 0 36 36">
            <circle
              className="text-white/5"
              strokeWidth="3"
              stroke="currentColor"
              fill="transparent"
              r="16"
              cx="18"
              cy="18"
            />
            <motion.circle
              initial={{ strokeDasharray: "0 100" }}
              animate={{ strokeDasharray: `${normalizedScore} 100` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={cn(
                "transition-colors duration-500",
                normalizedScore >= 80 ? "text-[#F5C542]" : normalizedScore >= 60 ? "text-white/40" : "text-rose-400"
              )}
              strokeWidth="3"
              strokeDasharray={`${normalizedScore} 100`}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="16"
              cx="18"
              cy="18"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase text-white/40 font-bold tracking-tighter">Score</span>
            <span className={cn(
              "text-sm font-bold",
              normalizedScore >= 80 ? "text-[#F5C542]" : "text-white"
            )}>
              {normalizedScore}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={cn(
            "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
            quality.bg,
            quality.color,
            quality.border
          )}>
            {quality.label}
          </span>
          <span className="text-[10px] font-medium text-white/30 uppercase tracking-widest">
            {lead.industry || "Technology"}
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Potential</p>
            <p className="text-sm font-bold text-[#F5C542]">$120k+</p>
          </div>
          <ChevronRight size={18} className="text-white/20 group-hover:text-white transition-colors" />
        </div>
      </div>

      {/* Hover Background Shine */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/[0.02] to-white/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
};

export default LeadCard;
