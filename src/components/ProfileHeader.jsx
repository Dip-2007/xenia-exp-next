import { motion } from 'framer-motion'

const ProfileHeader = () => {
    return (
        <div className="holographic-card tech-corners" style={{ marginBottom: '1rem', paddingBottom: '24px' }}>
            {/* Banner */}
            <div style={{
                height: '180px',
                background: 'linear-gradient(90deg, #1a1a2e, #16213e)',
                position: 'relative',
                overflow: 'hidden',
                borderBottom: '1px solid var(--corporation-blue)'
            }}>
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0, 255, 255, 0.05) 10px, rgba(0, 255, 255, 0.05) 20px)'
                }} />

                <div style={{ position: 'absolute', bottom: '10px', right: '10px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--corporate-blue)' }}>
                    SECTOR_7_BANNER.PNG
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: '0 24px', position: 'relative' }}>

                {/* Profile Picture */}
                <div style={{
                    width: '160px',
                    height: '160px',
                    clipPath: 'polygon(30% 0, 100% 0, 70% 100%, 0% 100%)', // Angular shape
                    background: 'var(--void-black)',
                    marginTop: '-60px',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid var(--glitch-green)'
                }}>
                    <span style={{ fontSize: '4rem' }}>👾</span>
                </div>

                {/* Info */}
                <div style={{ marginTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h1 className="glitch-text" data-text="XENIA" style={{ fontSize: '2.5rem', fontWeight: '900', margin: 0, color: 'white' }}>
                                XENIA
                            </h1>
                            <p className="neon-text" style={{ fontSize: '1.2rem', marginTop: '0.5rem', fontFamily: 'var(--font-mono)' }}>
                                CHIEF_SYNERGY_OFFICER
                            </p>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.8 }}>
                            <div style={{ width: 40, height: 40, border: '1px solid var(--corporate-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>VOID</div>
                            <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>The Void Inc.</span>
                        </div>
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}>
                        Dimension 404 // Recovering from Zoom Fatigue
                    </p>

                    {/* Stats */}
                    <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                        <span style={{ color: 'var(--corporate-blue)' }}>500+ <span style={{ color: 'var(--text-muted)' }}>CONNECTIONS</span></span>
                        <span style={{ color: 'var(--glitch-green)' }}>99 <span style={{ color: 'var(--text-muted)' }}>PROFILE_VIEWS</span></span>
                    </div>

                    {/* Buttons */}
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button style={{
                            padding: '10px 24px',
                            background: 'var(--corporate-blue)',
                            color: 'black',
                            fontWeight: 'bold',
                            border: 'none',
                            clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)',
                            cursor: 'pointer'
                        }}>
                            TOUCH_BASE
                        </button>
                        <button style={{
                            padding: '10px 24px',
                            background: 'transparent',
                            color: 'var(--text-main)',
                            border: '1px solid var(--text-main)',
                            clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0% 100%)',
                            cursor: 'pointer'
                        }}>
                            CIRCLE_BACK
                        </button>
                    </div>

                    {/* Satirical Card */}
                    <div style={{
                        marginTop: '2rem',
                        padding: '1rem',
                        borderLeft: '4px solid var(--glitch-green)',
                        background: 'rgba(0, 255, 0, 0.05)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <p style={{ fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--glitch-green)' }}>OPEN_TO_WORK</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>Looking for roles in: "Anything that isn't AI generated"</p>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default ProfileHeader
