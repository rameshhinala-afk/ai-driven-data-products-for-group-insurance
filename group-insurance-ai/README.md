# AI-Driven Data Products for Group Insurance

A full-stack React dashboard for managing group insurance portfolios using AI/ML capabilities.

## Features

- **Overview Dashboard** — KPI cards, sparklines, claims bar chart, AI pricing factor weights
- **Risk Scoring Engine** — Interactive risk meters per corporate group with deep-dive analytics
- **Claims AI Processor** — Live AI chatbot for claims Q&A (powered by Claude API)
- **Portfolio Management** — Industry segment breakdown & 90-day renewal pipeline
- **Smart Pricing AI** — XGBoost factor weights + AI pricing assistant chatbot
- **Alerts & Notifications** — Color-coded system alerts for fraud, repricing, model updates

## Getting Started

### Prerequisites
- Node.js 18+ installed

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:3000 in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## AI Integration

The Claims AI and Pricing AI modules use the Anthropic Claude API.  
Set your API key as an environment variable or update the fetch headers in `src/App.jsx`:

```js
headers: {
  "Content-Type": "application/json",
  "x-api-key": "YOUR_API_KEY_HERE",  // add this line
  "anthropic-version": "2023-06-01"
}
```

## Tech Stack

- React 18 + Vite
- Tabler Icons (webfont)
- Claude API (claude-sonnet-4-20250514)
- Pure CSS with CSS variables (light/dark mode)

## Project Structure

```
group-insurance-ai/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx        ← Main application (all components)
    └── index.css      ← Global styles & CSS variables
```
