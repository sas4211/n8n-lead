// src/components/ROIStats.tsx
import React, { useMemo } from 'react';
import KPICard from './kpi/KPICard';
import { Activity, Clock, TrendingUp } from 'lucide-react';

/**
 * ROIStats – premium KPI cards using the reusable KPICard component.
 */
const ROIStats: React.FC<{ leads: any[] }> = ({ leads }) => {
  const stats = useMemo(() => {
    const totalLeads = leads.length;
    const goldLeads = leads.filter((l) => Number(l.ai_score) >= 8).length;
    const hoursRecovered = (totalLeads * 0.25).toFixed(1);
    const pipelineValue = (goldLeads * 750).toLocaleString();
    return { totalLeads, hoursRecovered, pipelineValue };
  }, [leads]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <KPICard
        title="Total Leads"
        value={stats.totalLeads}
        icon={Activity}
      />
      <KPICard
        title="Hours Recovered"
        value={`${stats.hoursRecovered}h`}
        icon={Clock}
      />
      <KPICard
        title="Pipeline Value"
        value={`$${stats.pipelineValue}`}
        icon={TrendingUp}
      />
    </div>
  );
};

export default ROIStats;
