import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <a href="#home" className="text-2xl font-bold tracking-tighter text-slate-900 dark:text-white">
              DEV<span className="text-blue-500">.</span>
            </a>
            <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm max-w-xs">
              Building digital experiences that matter. Let's connect and create something amazing.
            </p>
          </motion.div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-6">
              {[
                { icon: Github, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Mail, href: 'mailto:hello@example.com' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="text-slate-400 hover:text-blue-500 transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              &copy; {currentYear} Alex Rivera. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
