import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail, Menu, Moon, Sun, X, Terminal, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { useActiveSection } from '../hooks/useActiveSection';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { theme, toggleTheme } = useTheme();
  const scrollPosition = useScrollPosition();
  const activeSection = useActiveSection(navLinks.map(link => link.href.replace('#', '')));
  const isScrolled = scrollPosition > 20;

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setVisible(false);
      } else {
        // Scrolling up
        setVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: visible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled 
          ? 'py-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-white/5 shadow-md' 
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Brand Mark */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:rotate-12 transition-transform duration-300">
            <Terminal size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tighter text-slate-900 dark:text-white leading-none">
              ABHAY
            </span>
            <span className="text-[10px] font-bold text-blue-600 tracking-[0.2em] leading-none mt-1">
              PORTFOLIO
            </span>
          </div>
        </motion.a>

        {/* Navigation Links & Actions */}
        <div className="flex items-center gap-8">
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative px-4 py-2 text-[13px] font-bold tracking-tight transition-all duration-300 group rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 ${
                    isActive 
                      ? 'text-blue-600' 
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-blue-50 dark:bg-blue-500/10 rounded-lg -z-0"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-all border border-transparent hover:border-blue-500/20"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </motion.button>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="hidden sm:flex px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-[13px] tracking-tight shadow-sm hover:shadow-blue-500/20 transition-all items-center gap-2"
            >
              Hire Me
              <ArrowRight size={14} />
            </motion.a>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white shadow-sm relative z-[101] hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[100] lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[75%] bg-white dark:bg-slate-900 z-[101] lg:hidden shadow-2xl flex flex-col"
            >
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                      <Terminal size={16} />
                    </div>
                    <span className="text-sm font-black tracking-tighter text-slate-900 dark:text-white">
                      ABHAY
                    </span>
                  </div>
                  <button
                    onClick={toggleMenu}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex flex-col gap-6">
                  {navLinks.map((link, index) => {
                    const isActive = activeSection === link.href.replace('#', '');
                    return (
                      <motion.a
                        key={link.name}
                        href={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setIsOpen(false)}
                        className={`relative text-3xl font-bold tracking-tight transition-all ${
                          isActive 
                            ? 'text-blue-600' 
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {link.name}
                        {isActive && (
                          <motion.div
                            layoutId="activeNavMobile"
                            className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.8)]"
                          />
                        )}
                      </motion.a>
                    );
                  })}
                </div>

                <div className="mt-auto pt-12">
                  <div className="flex flex-col gap-6">
                    <a 
                      href="#contact" 
                      onClick={() => setIsOpen(false)}
                      className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-center shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      Hire Me
                      <ArrowRight size={18} />
                    </a>
                    <div className="flex justify-center gap-8 text-slate-400">
                      <motion.a 
                        whileHover={{ y: -3, text: '#3b82f6' }}
                        href="https://github.com/Abhaykumar10773" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="hover:text-blue-600 transition-colors p-2"
                      >
                        <Github size={22} />
                      </motion.a>
                      <motion.a 
                        whileHover={{ y: -3, text: '#3b82f6' }}
                        href="#" 
                        className="hover:text-blue-600 transition-colors p-2"
                      >
                        <Linkedin size={22} />
                      </motion.a>
                      <motion.a 
                        whileHover={{ y: -3, text: '#3b82f6' }}
                        href="#" 
                        className="hover:text-blue-600 transition-colors p-2"
                      >
                        <Mail size={22} />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

