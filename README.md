# Lead Intelligence System (n8n‑lead)

A sleek, enterprise-grade AI-vetted lead-qualification system. This platform integrates a **Next.js 14 Dashboard** (powered by React, Recharts, and Framer Motion) with a robust **n8n automated workflow** to capture, enrich, and qualify inbound leads in real time using Gemini Pro.

## System Architecture

```mermaid
graph TD
    A[Inbound Lead Webhook] --> B[Clearbit Company Enrichment]
    B --> C[Gemini Pro AI Qualification]
    C --> D[Airtable Upsert]
    D --> E{Score >= 8?}
    E -- Yes --> F[Slack Notification]
    E -- Yes --> G[WhatsApp Notification]
    E -- No --> H[Log Success]
    
    subgraph "React Frontend Dashboard"
        I[useAirtableLeads Hook] <--> D
        J[ROIStats & KPI Section] --> I
        K[Opportunities Board] --> I
        L[AI Reasoning Drawer] --> I
        M[useFeedback Hook] --> N[n8n Feedback Webhook]
    end
    
    style C fill:#F5C542,stroke:#1A1A1A,stroke-width:2px,color:#000
    style I fill:#2A2A2A,stroke:#F5C542,stroke-width:2px,color:#fff
```

---

## Features

- **Automated Enrichment**: Resolves company details, domain-level statistics, and corporate details using Clearbit instantly.
- **AI-Powered Evaluation**: Scores leads (0–100) and writes detailed neural reasoning logs outlining commercial intent, pain point magnitude, and ICP fit.
- **Dynamic KPI Dashboard**: Real-time pipeline value, hours saved, and lead charts built with Recharts.
- **Premium User Experience**: Custom dark mode toggles, expanding search inputs with `Cmd+K` keyboard triggers, responsive slide-out menus, and fluid interactive drawers.

---

## Getting Started

### 1. Prerequisite Setup

Ensure you have Node.js 18+ and `npm` installed.

### 2. Install Dependencies

In the root directory, install the required packages:
```bash
npm install
```

### 3. Setup Airtable Table

To store and view lead data, you must configure an Airtable base with a table named **`Lead_Intelligence`**. Set up the following columns exactly as shown:

| Column Name | Field Type | Description |
| :--- | :--- | :--- |
| `lead_id` | **Single line text** | Unique identifier generated for the lead (acting as primary key) |
| `name` | **Single line text** | Full name of the contact |
| `email` | **Email** | Email address of the contact |
| `company` | **Single line text** | Enriched company name from Clearbit |
| `lead_score` | **Number (Integer)** | AI evaluation score from Gemini Pro (value 1–10) |
| `intent_summary` | **Long text** | High-level summary of the lead's commercial interest |
| `commercial_viability` | **Single select** | Options: `High`, `Medium`, `Low` |
| `reasoning_log` | **Long text** | Detailed logical explanation of why the score was assigned |
| `industry` | **Single line text** | (Optional) Primary industry of the enriched lead |

### 4. Configure Environment Variables

Create or update the `.env` file in the root folder with your credentials:

```ini
# Airtable Settings (Used by the Next.js React frontend)
NEXT_PUBLIC_AIRTABLE_BASE_ID=appxxxxxxxxxxxxxx
NEXT_PUBLIC_AIRTABLE_API_KEY=patxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Webhook Endpoints
NEXT_PUBLIC_FEEDBACK_WEBHOOK_URL=https://n8n.example.com/webhook/feedback

# Clearbit API Key (Used by the n8n Workflow)
CLEARBIT_API_KEY=sk_xxxxxxxxxxxxxxxxxxxxx

# Notification Integrations (Used by the n8n Workflow)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/xxx/xxx/xxxxxx
WHATSAPP_NUMBER=+1234567890
```

### 5. Running the n8n Workflow

1. Start n8n locally or on your server (ensure Ruflo is installed for open-source AI integration):
   ```bash
   npx ruflo start
   ```
2. Import the `lead-intelligence-workflow.json` workflow file inside the n8n dashboard interface (`http://localhost:5678`).
3. Set your Clearbit, Airtable, Slack, and WhatsApp variables inside the n8n credentials vault.
4. Activate the workflow.

### 6. Running the Dashboard Frontend

Run the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the Lead Engine Dashboard.

---

## Development & Cleanup Tools

- **Run Lint Checks**: `npm run lint` (uses custom `.eslintrc.json` config).
- **Run Unit Tests**: `npm test` (executes Jest suite and validates class mergers).
- **Build Production Bundle**: `npm run build` (Next.js production packaging).
