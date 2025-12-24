import { motion } from 'framer-motion'

// Mock icons 
const NavIcon = ({ type }) => {
    return (
        <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {type === 'home' && <span style={{ fontSize: '1.2rem' }}>🏠</span>}
            {type === 'network' && <span style={{ fontSize: '1.2rem' }}>🕸️</span>}
            {type === 'jobs' && <span style={{ fontSize: '1.2rem' }}>💼</span>}
            {type === 'messaging' && <span style={{ fontSize: '1.2rem' }}>💬</span>}
            {type === 'notifs' && <span style={{ fontSize: '1.2rem' }}>🔔</span>}
            {type === 'me' && <span style={{ fontSize: '1.2rem' }}>👽</span>}
        </div>
    )
}

const navItems = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'network', label: 'Network', icon: 'network' },
    { id: 'jobs', label: 'Missions', icon: 'jobs' },
    { id: 'messaging', label: 'Comms', icon: 'messaging' },
    { id: 'notifs', label: 'Alerts', icon: 'notifs' },
    { id: 'me', label: 'Identity', icon: 'me' },
]

const Navigation = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            style={{
                position: 'fixed',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 1000,
                display: 'flex',
                justifyContent: 'center',
                width: 'auto'
            }}
        >
            <div
                className="holographic-card"
                style={{
                    display: 'flex',
                    padding: '0.5rem 2rem',
                    borderRadius: '50px',
                    gap: '2rem',
                    border: '1px solid var(--corporate-blue)',
                    background: 'rgba(10, 10, 20, 0.8)'
                }}
            >
                {navItems.map((item) => (
                    <a
                        key={item.id}
                        href="#"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            color: item.id === 'me' ? 'var(--glitch-green)' : 'var(--text-main)',
                            fontSize: '0.7rem',
                            textDecoration: 'none',
                            gap: '4px'
                        }}
                    >
                        <NavIcon type={item.icon} />
                        <span style={{ fontFamily: 'var(--font-mono)', letterSpacing: '1px' }}>{item.label}</span>
                    </a>
                ))}
            </div>
        </motion.nav>
    )
}

export default Navigation
