const Sidebar = () => {
    const people = [
        { name: 'X-71', role: 'Cyber Security', connected: '2nd' },
        { name: 'Unit 9', role: 'AI Analyst', connected: '3rd' },
        { name: 'Dr. Void', role: 'Quantum Phys', connected: '1st' },
    ]

    return (
        <aside>
            {/* People Also Viewed */}
            <div className="holographic-card tech-corners" style={{ padding: '24px', marginBottom: '1rem' }}>
                <h3 className="neon-text" style={{ fontSize: '1rem', fontWeight: 'bold', margin: '0 0 1rem 0', fontFamily: 'var(--font-mono)' }}>
                // NEARBY_ENTITIES
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {people.map((p, i) => (
                        <li key={i} style={{ display: 'flex', gap: '0.8rem', marginBottom: '1rem' }}>
                            <div style={{ width: '40px', height: '40px', clipPath: 'polygon(20% 0, 100% 0, 80% 100%, 0% 100%)', background: 'var(--dim-purple)', opacity: 0.7 }} />
                            <div>
                                <p style={{ fontWeight: 'bold', fontSize: '0.9rem', margin: 0 }}>{p.name}</p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '2px 0' }}>{p.role}</p>
                                <button style={{
                                    background: 'transparent',
                                    border: '1px solid var(--corporate-blue)',
                                    color: 'var(--corporate-blue)',
                                    borderRadius: '4px',
                                    padding: '2px 12px',
                                    fontSize: '0.7rem',
                                    marginTop: '4px',
                                    cursor: 'pointer',
                                    fontFamily: 'var(--font-mono)'
                                }}>
                                    + LINK
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Ad / Promo */}
            <div className="holographic-card" style={{ padding: '16px', textAlign: 'center', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'right', fontFamily: 'var(--font-mono)' }}>SPONSORED_STREAM</p>
                <div style={{ margin: '1rem 0' }}>
                    <div style={{ width: '60px', height: '60px', background: 'linear-gradient(45deg, var(--glitch-green), transparent)', margin: '0 auto', border: '1px dashed var(--glitch-green)' }}></div>
                </div>
                <p style={{ fontSize: '0.9rem' }}>Escape the simulation. Upgrade your consciousness.</p>
            </div>

        </aside>
    )
}

export default Sidebar
