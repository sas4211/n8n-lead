'use client';

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  variant?: 'gold' | 'silver' | 'default';
}

const KPICard: React.FC<KPICardProps> = ({ 
  title, 
  value, 
  subValue, 
  icon: Icon, 
  trend,
  variant = 'default' 
}) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 group",
        variant === 'gold' && "border-[#F5C542]/20",
        variant === 'silver' && "border-white/20"
      )}
    >
      {/* Background Glow */}
      <div className={cn(
        "absolute -right-8 -top-8 h-32 w-32 rounded-full blur-[60px] transition-opacity duration-500 opacity-20 group-hover:opacity-40",
        variant === 'gold' ? "bg-[#F5C542]" : "bg-white"
      )} />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300",
            variant === 'gold' 
              ? "bg-[#F5C542] text-black shadow-[0_0_20px_rgba(245,197,66,0.3)]" 
              : "bg-white/10 text-white"
          )}>
            <Icon size={24} />
          </div>
          {trend && (
            <div className={cn(
              "px-2 py-1 rounded-lg text-xs font-bold",
              trend.isPositive ? "text-emerald-400 bg-emerald-400/10" : "text-rose-400 bg-rose-400/10"
            )}>
              {trend.value}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-medium text-white/50 mb-1">{title}</h3>
          <div className="flex items-baseline gap-2">
            <span className={cn(
              "text-3xl font-bold tracking-tight",
              variant === 'gold' ? "bg-gradient-to-br from-[#F5C542] to-[#FFDF70] bg-clip-text text-transparent" : "text-white"
            )}>
              {value}
            </span>
            {subValue && (
              <span className="text-sm text-white/40">{subValue}</span>
            )}
          </div>
        </div>

        {/* Shimmer Effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>
      </div>
    </motion.div>
  );
};

export default KPICard;
