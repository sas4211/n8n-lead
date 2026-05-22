import Layout from '../src/components/dashboard/Layout';

export default function ReportsPage() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#F5C542] to-white bg-clip-text text-transparent">
          Intelligence Reports
        </h1>
        <p className="text-white/40 max-w-md">
          Exportable PDF and Excel reports for your stakeholders.
        </p>
      </div>
    </Layout>
  );
}
