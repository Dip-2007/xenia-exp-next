'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Portal from '../../components/Portal';
import Navigation from '../../components/Navigation';
import ProfileHeader from '../../components/ProfileHeader';
import About from '../../components/About';
import Experience from '../../components/Experience';
import Sidebar from '../../components/Sidebar';
import ProfileLayout from '../../components/ProfileLayout';
import Contact from '../../components/Contact';

export default function OpenToWork() {
    const [hasEntered, setHasEntered] = useState(false);

    return (
        <div className="app-container" style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative' }}>
            <AnimatePresence>
                {!hasEntered ? (
                    <Portal key="portal" onEnter={() => setHasEntered(true)} />
                ) : (
                    <motion.div
                        key="main-content"
                        initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                        style={{ position: 'relative', zIndex: 1 }}
                    >
                        <Navigation />

                        <ProfileLayout>
                            {/* Main Column */}
                            <main>
                                <ProfileHeader />
                                <About />
                                <Experience />
                                <Contact />
                            </main>

                            {/* Right Sidebar */}
                            <Sidebar />
                        </ProfileLayout>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
