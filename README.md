# VC Analyst - Startup Analyzer

A basic prototype that uses Google's Gemini AI with web search to analyze startups.

Built with React, TypeScript, and Vite.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory and add your Gemini API key:
```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

To get a Gemini API key, visit: https://aistudio.google.com/app/apikey

## Run

Start the development server:
```bash
npm run dev
```

## Usage

1. Enter a startup name (e.g., "Stripe")
2. Enter the startup's URL (e.g., "https://stripe.com")
3. Click "Analyze" to get an AI-generated summary using web search

The app will use Gemini's web search capability to gather and analyze information about the startup, providing insights on:
- What the company does
- Business model
- Target market
- Key products/services
- Recent news or developments
- Competitive landscape
- Funding status

## Tech Stack

- React 19
- TypeScript
- Vite
- Google Generative AI SDK (Gemini)
