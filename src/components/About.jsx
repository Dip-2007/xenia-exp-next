import React from 'react'

const About = () => {
    return (
        <div className="holographic-card" style={{ padding: '24px', marginBottom: '1rem', borderRadius: '8px' }}>
            <h2 className="neon-text" style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 1rem 0', fontFamily: 'var(--font-mono)' }}>// ABOUT_SYSTEM</h2>

            <div style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-main)' }}>
                <p>
                    Humanoid developer unit located in Sector 7.
                    Primary directive: Convert coffee into code.
                    Secondary directive: Avoid merge conflicts.
                </p>
            </div>
        </div>
    )
}

export default About
