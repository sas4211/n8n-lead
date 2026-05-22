import React, { Suspense } from 'react';
import LeadsDashboard from '../src/components/LeadsDashboard';
import Layout from '../src/components/dashboard/Layout';

// Next.js page that shows the Lead Intelligence dashboard
export default function Home() {
  return (
    <Layout>
      <LeadsDashboard />
    </Layout>
  );
}
