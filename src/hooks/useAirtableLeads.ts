import { useState, useEffect } from 'react';

/**
 * Hook to fetch up to 50 leads from Airtable.
 * Replace <BASE_ID> and <API_KEY> with your actual Airtable credentials.
 */
export const useAirtableLeads = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const baseId = process.env.NEXT_PUBLIC_AIRTABLE_BASE_ID || ''; // Loaded from .env
        console.log('Airtable baseId:', baseId);
        const apiKey = process.env.NEXT_PUBLIC_AIRTABLE_API_KEY || ''; // Loaded from .env
        console.log('Airtable apiKey length:', apiKey.length);
        const url = `https://api.airtable.com/v0/${baseId}/Lead_Intelligence?maxRecords=50`;
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' },
        });
        if (!res.ok) throw new Error(`Airtable error ${res.status}`);
        const data = await res.json();
        const records = data.records.map((r: any) => ({ id: r.id, ...r.fields }));
        setLeads(records);
      } catch (e:any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  return { leads, loading, error };
};
