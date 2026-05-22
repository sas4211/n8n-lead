'use client';

import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Target, Zap } from 'lucide-react';

const revenueData = [
  { name: 'Jan', value: 4000, ai: 2400 },
  { name: 'Feb', value: 3000, ai: 1398 },
  { name: 'Mar', value: 2000, ai: 9800 },
  { name: 'Apr', value: 2780, ai: 3908 },
  { name: 'May', value: 1890, ai: 4800 },
  { name: 'Jun', value: 2390, ai: 3800 },
  { name: 'Jul', value: 3490, ai: 4300 },
];

const conversionData = [
  { name: 'Cold', value: 400, color: '#white/10' },
  { name: 'Vetted', value: 300, color: '#white/20' },
  { name: 'Gold', value: 200, color: '#F5C542' },
  { name: 'Closed', value: 100, color: '#F5C542' },
];

const AnalyticsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
      {/* Revenue Projection Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/5 bg-black/40 p-8 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-white">Revenue Projection</h3>
            <p className="text-sm text-white/40">AI-predicted vs actual growth</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#F5C542]/10 rounded-full border border-[#F5C542]/20">
            <TrendingUp size={14} className="text-[#F5C542]" />
            <span className="text-[10px] font-bold text-[#F5C542] uppercase tracking-wider">+24% Predict</span>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F5C542" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#F5C542" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1A1A1A', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}
                itemStyle={{ color: '#F5C542' }}
              />
              <Area 
                type="monotone" 
                dataKey="ai" 
                stroke="#F5C542" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorGold)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Conversion Funnel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden rounded-3xl border border-white/5 bg-black/40 p-8 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-white">Conversion Funnel</h3>
            <p className="text-sm text-white/40">Lead progression efficiency</p>
          </div>
          <Zap size={20} className="text-[#F5C542]" />
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={conversionData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 'bold' }}
                width={80}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ 
                  backgroundColor: '#1A1A1A', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px'
                }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={40}>
                {conversionData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={index > 1 ? '#F5C542' : 'rgba(255,255,255,0.1)'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsSection;
