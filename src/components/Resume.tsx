import { motion } from 'motion/react';
import { Download, FileText, CheckCircle2, Star } from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';

const highlights = [
  'Expertise in MERN Stack Development',
  'Strong Backend & API Development Skills',
  'Database Management (MongoDB, MySQL)',
  'Problem Solving & Data Structures',
  'Responsive UI/UX Design with Tailwind',
  'Version Control with Git & GitHub',
];

export const Resume = () => {
  return (
    <SectionWrapper id="resume" className="bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass dark:glass-dark rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
            <div className="flex flex-col md:flex-row">
              {/* Left Side - Info */}
              <div className="md:w-2/5 bg-slate-950 p-12 text-white">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mb-8">
                    <FileText size={40} />
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter mb-4">ABHAY <br />KUMAR</h3>
                  <p className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-10">MERN Stack Developer</p>
                  
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-4">Key Highlights</h4>
                      <ul className="space-y-4">
                        {highlights.map((item, index) => (
                          <motion.li 
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-3 text-sm text-slate-300 font-light"
                          >
                            <CheckCircle2 size={16} className="text-blue-500 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Side - CTA */}
              <div className="md:w-3/5 p-12 md:p-20 flex flex-col justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h4 className="text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-tight">
                    Ready to bring <br />
                    <span className="text-blue-500">Value to your Team.</span>
                  </h4>
                  <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-light">
                    I am a dedicated developer who loves to build things that work seamlessly. 
                    My focus is on writing clean, maintainable code and delivering high-quality user experiences.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <Star size={20} />
                      </div>
                      <span className="font-bold text-slate-700 dark:text-slate-300">Fast Learner</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <Star size={20} />
                      </div>
                      <span className="font-bold text-slate-700 dark:text-slate-300">Team Player</span>
                    </div>
                  </div>

                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-3 px-10 py-5 bg-blue-600 text-white rounded-full font-bold shadow-xl shadow-blue-500/20 transition-all"
                  >
                    <Download size={24} />
                    <span>Download Full CV</span>
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
