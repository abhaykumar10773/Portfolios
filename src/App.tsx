/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Loader } from './components/Loader';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500 selection:bg-blue-500/30 selection:text-blue-500">
        <Loader />
        
        {/* Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[100] origin-left"
          style={{ scaleX }}
        />

        {/* Custom Cursor Effect (Desktop only) */}
        <motion.div
          className="fixed top-0 left-0 w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/50 pointer-events-none z-[9999] hidden lg:block backdrop-blur-[2px]"
          animate={{ 
            x: mousePosition.x - 16, 
            y: mousePosition.y - 16,
            scale: isHovering ? 2.5 : 1,
            backgroundColor: isHovering ? 'rgba(37, 99, 235, 0.1)' : 'rgba(37, 99, 235, 0.2)',
          }}
          transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
        />
        <motion.div
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-blue-600 pointer-events-none z-[9999] hidden lg:block"
          animate={{ x: mousePosition.x - 3, y: mousePosition.y - 3 }}
          transition={{ type: 'spring', damping: 35, stiffness: 450, mass: 0.2 }}
        />

        <Navbar />
        
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Resume />
              <Experience />
              <Contact />
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}
