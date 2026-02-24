import React from 'react';

const ResultCard = ({ result }) => {
    if (!result) return null;

    const { verdict, safety_score, risk_breakdown, signals, layers } = result;

    return (
        <div className="nd-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                    <div className="nd-label">VERDICT</div>
                    <h2 style={{
                        margin: 0,
                        fontSize: '3rem',
                        lineHeight: 1,
                        color: verdict === 'SAFE' ? 'var(--nothing-black)' : 'var(--nothing-red)',
                        letterSpacing: '-2px'
                    }}>
                        {verdict}
                    </h2>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div className="nd-label">SCORE</div>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', lineHeight: 1 }}>
                        {safety_score}
                    </div>
                </div>
            </div>

            <div style={{ marginBottom: '2rem', borderTop: '2px solid var(--nothing-black)', paddingTop: '1rem' }}>
                <div className="nd-label" style={{ marginBottom: '1rem' }}>ANALYSIS LAYERS</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--nothing-black)', border: '1px solid var(--nothing-black)' }}>
                    {layers && Object.entries(layers).map(([key, data]) => (
                        <div key={key} style={{ background: 'var(--nothing-white)', padding: '1rem' }}>
                            <div style={{ fontSize: '0.6rem', color: 'var(--nothing-grey)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                                {key.replace('layer_', '').replace('_', ' ')}
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                                {data.score}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                    <div className="nd-label">RISK FACTORS</div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {risk_breakdown.length > 0 ? (
                            risk_breakdown.map((risk, i) => (
                                <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'start' }}>
                                    <span style={{ color: 'var(--nothing-red)', marginRight: '0.5rem' }}>×</span>
                                    {risk}
                                </li>
                            ))
                        ) : (
                            <li style={{ color: 'var(--nothing-grey)' }}>Nothing detected.</li>
                        )}
                    </ul>
                </div>

                <div>
                    <div className="nd-label">SIGNALS</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.9rem' }}>
                        <div>HTTPS: {signals.has_https ? 'YES' : 'NO'}</div>
                        <div>IP Host: {signals.has_ip ? 'YES' : 'NO'}</div>
                        <div>TLD: .{signals.tld}</div>
                        <div>Length: {signals.url_length}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultCard;
