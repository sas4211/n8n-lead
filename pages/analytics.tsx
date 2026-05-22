import Layout from '../src/components/dashboard/Layout';
import AnalyticsSection from '../src/components/AnalyticsSection';

export default function AnalyticsPage() {
  return (
    <Layout>
      <div className="space-y-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[#F5C542] to-white bg-clip-text text-transparent">
          Detailed Analytics
        </h1>
        <AnalyticsSection />
      </div>
    </Layout>
  );
}
