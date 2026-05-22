import Layout from '../src/components/dashboard/Layout';

export default function AIInsightsPage() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#F5C542] to-white bg-clip-text text-transparent">
          AI Insights
        </h1>
        <p className="text-white/40 max-w-md">
          Neural engine analysis of your market trends and lead behavior.
        </p>
      </div>
    </Layout>
  );
}
