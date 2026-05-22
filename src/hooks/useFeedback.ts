import { useState } from 'react';

/**
 * Hook to send thumbs‑up / thumbs‑down feedback to an n8n webhook.
 * The webhook URL should be replaced with the actual endpoint.
 */
export const useFeedback = () => {
  const [loading, setLoading] = useState(false);

  const sendFeedback = async ({ leadId, feedback }: { leadId: string; feedback: 'up' | 'down' }) => {
    setLoading(true);
    try {
      const webhookUrl = process.env.NEXT_PUBLIC_FEEDBACK_WEBHOOK_URL || 'https://n8n.example.com/webhook/feedback';
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId, feedback }),
      });
    } finally {
      setLoading(false);
    }
  };

  return { sendFeedback, loading };
};
