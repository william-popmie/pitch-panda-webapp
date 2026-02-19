import { useState } from 'react'
import { analyzeStartup } from './lib/analysis'
import type { StartupAnalysis } from './lib/schemas'
import './App.css'

function App() {
  const [startupName, setStartupName] = useState('')
  const [startupUrl, setStartupUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState<StartupAnalysis | null>(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!startupName || !startupUrl) {
      setError('Please enter both startup name and URL')
      return
    }

    setLoading(true)
    setError('')
    setAnalysis(null)

    try {
      const result = await analyzeStartup(startupName, startupUrl)
      setAnalysis(result)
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
        onClick={handleAnalyze}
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

      {analysis && (
        <div style={{ marginTop: '2rem' }}>

          <section style={sectionStyle}>
            <h2>Problem / Solution</h2>
            <h3 style={labelStyle}>Problem</h3>
            <p style={textStyle}>{analysis.problem}</p>
            <h3 style={labelStyle}>Solution</h3>
            <p style={textStyle}>{analysis.solution}</p>
          </section>

          <section style={sectionStyle}>
            <h2>Founding Team</h2>
            {analysis.founders.length === 0 && (
              <p style={textStyle}>No founder information found.</p>
            )}
            {analysis.founders.map((founder, i) => (
              <div key={i} style={cardStyle}>
                <strong>{founder.name}</strong>
                {founder.title && <span style={{ color: '#666', marginLeft: '0.5rem' }}>— {founder.title}</span>}
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem' }}>{founder.background}</p>
              </div>
            ))}
          </section>

          <section style={sectionStyle}>
            <h2>Competitive Landscape</h2>
            {analysis.competitors.length === 0 && (
              <p style={textStyle}>No competitor information found.</p>
            )}
            {analysis.competitors.map((competitor, i) => (
              <div key={i} style={cardStyle}>
                <strong>{competitor.name}</strong>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem' }}>{competitor.description}</p>
              </div>
            ))}
          </section>

        </div>
      )}
    </div>
  )
}

const sectionStyle: React.CSSProperties = {
  marginBottom: '2rem',
  padding: '1.5rem',
  backgroundColor: '#f5f5f5',
  borderRadius: '4px',
}

const labelStyle: React.CSSProperties = {
  margin: '1rem 0 0.25rem',
  fontSize: '0.95rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: '#555',
}

const textStyle: React.CSSProperties = {
  margin: 0,
  lineHeight: '1.6',
}

const cardStyle: React.CSSProperties = {
  padding: '0.75rem 1rem',
  marginBottom: '0.75rem',
  backgroundColor: 'white',
  borderRadius: '4px',
  border: '1px solid #e0e0e0',
}

export default App
