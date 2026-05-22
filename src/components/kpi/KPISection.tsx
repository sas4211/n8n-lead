'use client';

import React from 'react';
import KPICard from './KPICard';
import { 
  Users, 
  Clock, 
  BarChart3, 
  Sparkles, 
  Target, 
  Zap,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

const kpiData = [
  {
    title: "Total Leads Vetted",
    value: "1,284",
    subValue: "+12% vs last month",
    icon: Users,
    trend: { value: "+12.5%", isPositive: true },
    variant: 'default' as const
  },
  {
    title: "Hours Recovered",
    value: "420h",
    subValue: "ROI: $12.5k saved",
    icon: Clock,
    trend: { value: "+18.2%", isPositive: true },
    variant: 'gold' as const
  },
  {
    title: "Pipeline Value",
    value: "$4.2M",
    subValue: "Expected Rev.",
    icon: BarChart3,
    trend: { value: "+5.4%", isPositive: true },
    variant: 'default' as const
  },
  {
    title: "Gold Leads",
    value: "84",
    subValue: "High-intent matches",
    icon: Sparkles,
    trend: { value: "+24.1%", isPositive: true },
    variant: 'gold' as const
  },
  {
    title: "Conversion Prediction",
    value: "68%",
    subValue: "Avg. AI Confidence",
    icon: Target,
    trend: { value: "+2.1%", isPositive: true },
    variant: 'default' as const
  },
  {
    title: "AI Confidence Score",
    value: "94",
    subValue: "System reliability",
    icon: ShieldCheck,
    trend: { value: "Stable", isPositive: true },
    variant: 'silver' as const
  }
];

const KPISection: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section Header */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 w-2 rounded-full bg-[#F5C542] animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C542]">AI Intelligence Engine Active</span>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight mb-4">
            Lead <span className="bg-gradient-to-r from-[#F5C542] via-[#FFDF70] to-white bg-clip-text text-transparent">Intelligence</span> Dashboard
          </h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            Harnessing advanced neural networks to identify, vet, and prioritize high-value opportunities with 
            <span className="text-white/80 font-medium"> 94% accuracy.</span>
          </p>
        </motion.div>
        
        {/* Decorative Light Sweep */}
        <div className="absolute -left-20 -top-20 w-[600px] h-[600px] bg-gradient-to-br from-[#F5C542]/10 to-transparent blur-[120px] -z-10" />
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiData.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <KPICard {...kpi} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default KPISection;
