import { motion } from 'framer-motion'

const Contact = () => {
    return (
        <footer
            id="comms"
            style={{
                padding: '6rem 4rem',
                background: 'var(--deep-blue)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div style={{ position: 'relative', zIndex: 1 }}>
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize: '3rem',
                        color: 'var(--glitch-green)',
                        marginBottom: '2rem',
                        fontFamily: 'var(--font-mono)'
                    }}
                >
                    ESTABLISH_UPLINK
                </motion.h2>

                <p style={{ color: 'var(--text-main)', marginBottom: '3rem', fontSize: '1.2rem' }}>
                    Signal strength is strong. Identify yourself to initiate protocol.
                </p>

                <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
                    {['LINKEDIN', 'GITHUB', 'EMAIL'].map((platform, i) => (
                        <motion.a
                            key={platform}
                            href="#"
                            whileHover={{ scale: 1.1, textShadow: '0 0 8px var(--corporate-blue)', color: 'var(--corporate-blue)' }}
                            whileTap={{ scale: 0.9 }}
                            style={{
                                padding: '1rem 2rem',
                                border: '1px solid var(--text-muted)',
                                color: 'var(--text-muted)',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '1rem',
                                cursor: 'pointer'
                            }}
                        >
                            {platform}_[0{i + 1}]
                        </motion.a>
                    ))}
                </div>

                <div style={{ marginTop: '5rem', color: 'var(--text-muted)', fontSize: '0.8rem', opacity: 0.6 }}>
                    <p>XENIA.SYS VER 2.6 // DIMENSION 404</p>
                    <p>© 2024 CORPO-REALITY INC.</p>
                </div>
            </div>
        </footer>
    )
}

export default Contact
