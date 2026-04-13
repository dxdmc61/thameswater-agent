# Thames Water — Agentic Website

An AI-powered agentic customer portal replicating the full functionality of thameswater.co.uk, powered by Claude Sonnet via the Anthropic API. Customers can interact conversationally to pay bills, report problems, submit meter readings, manage their account, and more.

---

## Features

- **Pay bills** — walkthrough payment with confirmation references
- **Submit meter readings** — record readings with usage calculation
- **Report problems** — log leaks, burst pipes, low pressure, outages
- **Moving home** — full move-in/move-out flow
- **Financial help** — WaterSure, Thames Assist, payment plans
- **Priority Services** — register vulnerable customers for extra support
- **Water saving** — personalised tips and free device recommendations
- **Account management** — update details, Direct Debit, tariff changes
- **Simulated account data** — realistic dummy account for demo purposes

---

## Deploy to Vercel (5 minutes)

### Option A: Deploy via Vercel CLI

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Clone/download this project
cd thameswater-agent

# 3. Install dependencies
npm install

# 4. Deploy to Vercel
vercel

# 5. Set your Anthropic API key
vercel env add ANTHROPIC_API_KEY
# Paste your key when prompted

# 6. Redeploy with the env var
vercel --prod
```

### Option B: Deploy via GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. In **Environment Variables**, add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from [console.anthropic.com](https://console.anthropic.com)
4. Click **Deploy** — done!

---

## Local Development

```bash
# Install dependencies
npm install

# Copy env file and add your key
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# Run with Vercel dev (recommended — runs serverless functions locally)
npx vercel dev

# OR run with Node directly (requires a simple local server setup)
npm run dev
```

Visit `http://localhost:3000`

---

## Project Structure

```
thameswater-agent/
├── api/
│   └── chat.js          # Vercel serverless function (POST /api/chat)
├── public/
│   ├── index.html       # Main HTML page
│   ├── styles.css       # Full stylesheet
│   └── app.js           # Frontend JavaScript
├── vercel.json          # Vercel routing config
├── package.json
├── .env.example
└── README.md
```

---

## API Endpoint

`POST /api/chat`

**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "Pay my bill" }
  ]
}
```

**Response:**
```json
{
  "reply": "I've processed your payment of £89.42..."
}
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `ANTHROPIC_API_KEY` | Your Anthropic API key (required) |

---

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS (no framework, fast load)
- **Backend**: Node.js serverless function (Vercel)
- **AI**: Claude Sonnet (`claude-sonnet-4-20250514`) via Anthropic SDK
- **Deployment**: Vercel (static + serverless)

---

## Customisation

To adapt for a real deployment:
1. Replace dummy account data in `api/chat.js` with real API/database calls
2. Add authentication (e.g., Auth0, NextAuth)
3. Integrate with Thames Water's actual backend APIs
4. Add session persistence for multi-device support

---

## Licence

Demo project. Thames Water branding belongs to Thames Water Utilities Limited.
