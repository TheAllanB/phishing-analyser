import React from 'react';

const ExplanationSection = ({ aiAnalysis }) => {
    if (!aiAnalysis) return null;

    const { decision, explanation, alternatives, score } = aiAnalysis;

    // Map decision to Cyberpunk colors
    let decisionColor = 'var(--text-primary)';
    if (decision === 'SAFE_TO_CLICK') decisionColor = 'var(--accent-safe)';
    else if (decision === 'DO_NOT_CLICK') decisionColor = 'var(--accent-malicious)';
    else if (decision === 'CAUTION') decisionColor = 'var(--accent-suspicious)';

    return (
        <div style={{
            marginTop: '2rem',
            borderLeft: '4px solid var(--accent-cyber)',
            background: 'rgba(0, 217, 247, 0.05)',
            padding: '1.5rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                background: 'var(--accent-cyber)',
                color: 'var(--bg-primary)',
                padding: '0.2rem 0.5rem',
                fontSize: '0.7rem',
                fontWeight: 'bold'
            }}>
                SECURITY ANALYSIS
            </div>

            <h3 style={{ color: 'var(--accent-cyber)', marginTop: 0 }}>INTELLIGENCE SUMMARY</h3>

            {/* Display Strict Decision if available */}
            {decision && (
                <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: decisionColor,
                    marginBottom: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                }}>
                    [{decision.replace(/_/g, ' ')}]
                </div>
            )}

            <div style={{ lineHeight: '1.6', fontSize: '1.05rem', marginBottom: '1rem' }}>
                {explanation}
            </div>

            {/* Display Alternatives if available */}
            {alternatives && alternatives.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>SAFE ALTERNATIVES DETECTED:</div>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {alternatives.map((alt, index) => (
                            <a
                                key={index}
                                href={alt.startsWith('http') ? alt : `https://${alt}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    border: '1px solid var(--accent-safe)',
                                    padding: '0.3rem 0.8rem',
                                    color: 'var(--accent-safe)',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    background: 'rgba(0, 255, 157, 0.1)'
                                }}
                            >
                                {alt}
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {score !== undefined && (
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Confidence Score: <span style={{ color: 'var(--text-primary)' }}>{score}/100</span>
                </div>
            )}
        </div>
    );
};

export default ExplanationSection;
