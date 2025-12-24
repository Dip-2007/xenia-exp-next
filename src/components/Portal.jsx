'use client';

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const Portal = ({ onEnter }) => {
    const [isWarping, setIsWarping] = useState(false)
    const [isMounted, setIsMounted] = useState(false)
    const canvasRef = useRef(null)
    const mouseRef = useRef({ x: 0, y: 0 })

    useEffect(() => {
        setIsMounted(true)
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animationFrameId
        let particles = []
        const particleCount = 500
        const sphereRadius = 280
        let perspective = 800

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            perspective = canvas.width / 2
        }

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect()
            mouseRef.current = {
                x: (e.clientX - rect.left - canvas.width / 2) / (canvas.width / 2),
                y: (e.clientY - rect.top - canvas.height / 2) / (canvas.height / 2)
            }
        }

        class Particle {
            constructor() {
                this.theta = Math.random() * Math.PI * 2
                this.phi = Math.acos((Math.random() * 2) - 1)

                this.x = sphereRadius * Math.sin(this.phi) * Math.cos(this.theta)
                this.y = sphereRadius * Math.sin(this.phi) * Math.sin(this.theta)
                this.z = sphereRadius * Math.cos(this.phi)

                this.baseSize = Math.random() * 2 + 0.5
                this.vx = (Math.random() - 0.5) * 2
                this.vy = (Math.random() - 0.5) * 2
                this.vz = Math.random() * 5 + 4
            }

            project(rotX, rotY, warping) {
                let x1 = this.x * Math.cos(rotY) - this.z * Math.sin(rotY)
                let z1 = this.z * Math.cos(rotY) + this.x * Math.sin(rotY)

                let y1 = this.y * Math.cos(rotX) - z1 * Math.sin(rotX)
                let z2 = z1 * Math.cos(rotX) + this.y * Math.sin(rotX)

                if (warping) {
                    this.z += this.vz * 25
                    this.x += this.x * 0.05
                    this.y += this.y * 0.05
                    z2 = this.z
                }

                const scale = perspective / (perspective - z2 + (warping ? 0 : 450))

                this.screenX = canvas.width / 2 + x1 * scale
                this.screenY = canvas.height / 2 + y1 * scale
                this.scale = scale
            }

            draw() {
                const alpha = Math.max(0.1, Math.min(0.8, this.scale * 0.8))
                ctx.fillStyle = `rgba(14, 60, 126, ${alpha})`

                if (isWarping) {
                    const length = this.scale * 40
                    const angle = Math.atan2(this.screenY - canvas.height / 2, this.screenX - canvas.width / 2)

                    ctx.strokeStyle = `rgba(14, 60, 126, ${alpha})`
                    ctx.lineWidth = this.baseSize * this.scale
                    ctx.beginPath()
                    ctx.moveTo(this.screenX, this.screenY)
                    ctx.lineTo(this.screenX - Math.cos(angle) * length, this.screenY - Math.sin(angle) * length)
                    ctx.stroke()

                } else {
                    ctx.beginPath()
                    ctx.arc(this.screenX, this.screenY, this.baseSize * this.scale, 0, Math.PI * 2)
                    ctx.fill()
                }
            }
        }

        const init = () => {
            resize()
            particles = []
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle())
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            const rotY = mouseRef.current.x * 1.2
            const rotX = -mouseRef.current.y * 1.2

            particles.sort((a, b) => b.z - a.z)

            particles.forEach(p => {
                p.project(rotX, rotY, isWarping)
                p.draw()
            })

            if (!isWarping) {
                ctx.strokeStyle = 'rgba(14, 60, 126, 0.15)'
                ctx.lineWidth = 0.5

                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < Math.min(i + 15, particles.length); j++) {
                        const p1 = particles[i]
                        const p2 = particles[j]

                        const dx = p1.screenX - p2.screenX
                        const dy = p1.screenY - p2.screenY
                        const dist = Math.sqrt(dx * dx + dy * dy)

                        if (dist < 100) {
                            ctx.beginPath()
                            ctx.moveTo(p1.screenX, p1.screenY)
                            ctx.lineTo(p2.screenX, p2.screenY)
                            ctx.stroke()
                        }
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate)
        }

        window.addEventListener('resize', resize)
        window.addEventListener('mousemove', handleMouseMove)
        init()
        animate()

        return () => {
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', handleMouseMove)
            cancelAnimationFrame(animationFrameId)
        }
    }, [isWarping])

    const handleEnter = () => {
        setIsWarping(true)
        setTimeout(onEnter, 1500)
    }

    return (
        <motion.div
            className="portal-container"
            exit={{ opacity: 0, transition: { duration: 1 } }}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                background: '#e0f2fe',
                color: '#1e3a8a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}
        >
            <div style={{
                position: 'absolute',
                top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '120vw', height: '120vh',
                background: 'radial-gradient(circle at center, #f0f9ff 10%, #bfdbfe 60%, #93c5fd 100%)',
                zIndex: -4
            }} />

            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(30, 58, 138, 0.1) 1px, transparent 1px), 
                    linear-gradient(90deg, rgba(30, 58, 138, 0.1) 1px, transparent 1px)
                 `,
                backgroundSize: '30px 30px',
                zIndex: -3
            }} />

            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'radial-gradient(rgba(30, 58, 138, 0.15) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
                backgroundPosition: '15px 15px',
                zIndex: -3
            }} />

            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '-10%',
                    width: '800px',
                    height: '800px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(96, 165, 250, 0.3) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: -2
                }}
            />
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    x: [0, -50, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                style={{
                    position: 'absolute',
                    bottom: '-20%',
                    right: '-10%',
                    width: '700px',
                    height: '700px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: -2
                }}
            />

            <canvas
                ref={canvasRef}
                style={{ position: 'absolute', inset: 0, zIndex: 0 }}
            />

            <motion.div
                animate={isWarping ? { scale: 3, opacity: 0, filter: 'blur(20px)' } : { opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                style={{
                    zIndex: 10,
                    textAlign: 'center',
                    pointerEvents: isWarping ? 'none' : 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}
            >
                {/* Animated LinkedIn Logo - Smaller */}
                <motion.div
                    animate={{
                        y: [0, -8, 0],
                        scale: [1, 1.03, 1]
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{ marginBottom: '1.5rem' }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="85" height="85">
                        <path fill="#0077b5" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                </motion.div>

                {isMounted && (
                    <motion.p
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.02
                                }
                            }
                        }}
                        initial="hidden"
                        animate="visible"
                        style={{
                            color: '#475569',
                            maxWidth: '400px',
                            margin: '0 auto 2rem auto',
                            lineHeight: 1.5,
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            textAlign: 'center',
                            gap: '8px'
                        }}
                    >
                        {"CONNECTING THE WORLD'S PROFESSIONALS".split(" ").map((word, wordIndex) => (
                            <span key={wordIndex} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                                {word.split("").map((char, charIndex) => (
                                    <motion.span
                                        key={charIndex}
                                        variants={{
                                            hidden: { opacity: 0, scale: 2, filter: 'blur(10px)', x: Math.random() * 80 - 40, y: Math.random() * 80 - 40 },
                                            visible: { opacity: 1, scale: 1, filter: 'blur(0px)', x: 0, y: 0 }
                                        }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        style={{ display: 'inline-block' }}
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </span>
                        ))}
                    </motion.p>
                )}

                <button
                    onClick={handleEnter}
                    style={{
                        background: '#0077b5',
                        color: 'white',
                        border: 'none',
                        padding: '0.7rem 2.2rem',
                        fontSize: '0.85rem',
                        letterSpacing: '2px',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        boxShadow: '0 4px 15px rgba(0, 119, 181, 0.3)',
                        marginTop: '0.5rem' // Moved upside
                    }}
                    onMouseOver={(e) => {
                        e.target.style.transform = 'translateY(-2px)'
                        e.target.style.boxShadow = '0 6px 20px rgba(0, 119, 181, 0.4)'
                    }}
                    onMouseOut={(e) => {
                        e.target.style.transform = 'translateY(0)'
                        e.target.style.boxShadow = '0 4px 15px rgba(0, 119, 181, 0.3)'
                    }}
                >
                    Connect
                </button>
            </motion.div>
        </motion.div>
    )
}

export default Portal
