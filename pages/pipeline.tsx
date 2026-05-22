import Layout from '../src/components/dashboard/Layout';

export default function PipelinePage() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#F5C542] to-white bg-clip-text text-transparent">
          Sales Pipeline
        </h1>
        <p className="text-white/40 max-w-md">
          Track your deals from qualification to close with automated status updates.
        </p>
      </div>
    </Layout>
  );
}
