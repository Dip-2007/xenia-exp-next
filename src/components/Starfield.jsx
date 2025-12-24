import { motion } from 'framer-motion'

const Starfield = () => {
    return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
            {/* Generating static stars causing less render load than generating constantly */}
            {[...Array(50)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [Math.random() * 1000, -10],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: Math.random() * 20 + 20,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: Math.random() * 20
                    }}
                    style={{
                        position: 'absolute',
                        left: `${Math.random() * 100}%`,
                        width: `${Math.random() * 3}px`,
                        height: `${Math.random() * 3}px`,
                        background: 'rgba(255, 255, 255, 0.3)',
                        borderRadius: '50%'
                    }}
                />
            ))}
        </div>
    )
}

export default Starfield
