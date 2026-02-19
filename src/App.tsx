import { useState } from 'react'
import { GoogleGenAI } from '@google/genai'
import './App.css'

function App() {
  const [startupName, setStartupName] = useState('')
  const [startupUrl, setStartupUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState('')
  const [error, setError] = useState('')

  const analyzeStartup = async () => {
    if (!startupName || !startupUrl) {
      setError('Please enter both startup name and URL')
      return
    }

    setLoading(true)
    setError('')
    setSummary('')

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY

      if (!apiKey) {
        throw new Error('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env file')
      }

      const ai = new GoogleGenAI({ apiKey })

      const prompt = `You are a VC analyst. Research and analyze the startup "${startupName}" at ${startupUrl}.

Please search for information about this company and provide a comprehensive summary including:
1. What the company does
2. Business model
3. Target market
4. Key products/services
5. Recent news or developments
6. Competitive landscape
7. Funding status (if available)

Use your knowledge and provide a detailed analysis. Be concise but thorough.`

      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-exp",
        contents: prompt
      })

      const text = response.text || 'No response generated'

      setSummary(text)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze startup')
      console.error('Error analyzing startup:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>VC Analyst - Startup Analyzer</h1>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Startup Name:
          <input
            type="text"
            value={startupName}
            onChange={(e) => setStartupName(e.target.value)}
            placeholder="e.g., Stripe"
            style={{
              width: '100%',
              padding: '0.5rem',
              marginTop: '0.25rem',
              fontSize: '1rem'
            }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Startup URL:
          <input
            type="url"
            value={startupUrl}
            onChange={(e) => setStartupUrl(e.target.value)}
            placeholder="e.g., https://stripe.com"
            style={{
              width: '100%',
              padding: '0.5rem',
              marginTop: '0.25rem',
              fontSize: '1rem'
            }}
          />
        </label>
      </div>

      <button
        onClick={analyzeStartup}
        disabled={loading}
        style={{
          padding: '0.75rem 2rem',
          fontSize: '1rem',
          backgroundColor: '#646cff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.6 : 1
        }}
      >
        {loading ? 'Analyzing...' : 'Analyze'}
      </button>

      {error && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          backgroundColor: '#ff000020',
          borderRadius: '4px',
          color: '#ff4444'
        }}>
          {error}
        </div>
      )}

      {summary && (
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px',
          whiteSpace: 'pre-wrap',
          lineHeight: '1.6'
        }}>
          <h2>Analysis Summary</h2>
          <div>{summary}</div>
        </div>
      )}
    </div>
  )
}

export default App
