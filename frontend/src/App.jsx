import { useState } from 'react'
import ResultCard from './components/ResultCard/ResultCard'
import ExplanationSection from './components/ExplanationSection/ExplanationSection'
import './index.css'

function App() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const analyzeUrl = async (e) => {
    e.preventDefault()
    if (!url) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      // Use env var for base URL if set, otherwise default to relative path (proxied by Vite or Vercel)
      const baseUrl = import.meta.env.VITE_API_BASE_URL || '';
      const apiUrl = `${baseUrl}/api/analyze`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      })

      if (!response.ok) {
        throw new Error('Analysis failed. Server might be down or busy.')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      console.error(err)
      setError(err.message || 'An error occurred during analysis')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="nd-container">
      <header className="nd-header">
        <div>
          <h1 className="nd-title">PHISHING<br />(ANALYZER)</h1>
        </div>
        <div className="nd-status">
          Operational
        </div>
      </header>

      <main>
        <section style={{ marginBottom: '3rem' }}>
          <form onSubmit={analyzeUrl}>
            <div className="nd-input-group">
              <input
                type="text"
                className="nd-input"
                placeholder="Paste URL here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={loading}
              />
            </div>
            <button type="submit" className="nd-btn" disabled={loading}>
              {loading ? '( PROCESSING )' : '( ANALYZE URL )'}
            </button>
          </form>
          {error && (
            <div style={{ marginTop: '1rem', color: 'var(--nothing-red)', fontFamily: 'var(--font-dot)' }}>
              Error: {error}
            </div>
          )}
        </section>

        {result && (
          <div className="fade-in">
            <ResultCard result={result} />
            <ExplanationSection aiAnalysis={result.ai_analysis} />
          </div>
        )}
      </main>

      <footer style={{ marginTop: 'auto', paddingTop: '2rem', textAlign: 'center', fontFamily: 'var(--font-dot)', color: 'var(--nothing-grey)', fontSize: '0.7rem' }}>
        NOTHING PHISHING v1.0 • 2026
      </footer>
    </div>
  )
}

export default App
