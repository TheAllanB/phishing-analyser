import React from 'react';

const ExplanationSection = ({ aiAnalysis }) => {
    if (!aiAnalysis) return null;

    const { decision, explanation, alternatives } = aiAnalysis;

    // Determine styles based on decision
    let decisionClass = 'nd-decision';
    if (decision === 'SAFE_TO_CLICK') decisionClass += ' safe';
    else if (decision === 'DO_NOT_CLICK') decisionClass += ' danger';
    else decisionClass += ' caution';

    const formattedDecision = decision ? decision.replace(/_/g, ' ') : 'ANALYSIS COMPLETE';

    return (
        <div className="nd-card" style={{ background: 'var(--nothing-bg)', border: 'none', boxShadow: 'none', padding: '0', marginTop: '2rem' }}>
            <div className="nd-label">INTELLIGENCE SUMMARY</div>

            <div className={decisionClass}>
                {formattedDecision}
            </div>

            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                {explanation}
            </p>

            {alternatives && alternatives.length > 0 && (
                <div>
                    <div className="nd-label">SAFE ALTERNATIVES</div>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {alternatives.map((alt, index) => (
                            <a
                                key={index}
                                href={alt.startsWith('http') ? alt : `https://${alt}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    background: 'var(--nothing-white)',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '30px',
                                    textDecoration: 'none',
                                    color: 'var(--nothing-black)',
                                    border: '1px solid var(--nothing-black)',
                                    fontSize: '0.9rem',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}
                            >
                                <span style={{ marginRight: '5px', color: 'var(--nothing-green)' }}>●</span> {alt}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExplanationSection;
