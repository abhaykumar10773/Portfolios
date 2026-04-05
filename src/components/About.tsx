import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Award, Briefcase, Code2, Users } from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';
import profile from "../assets/profile.jpg";

const stats = [
  { label: 'Projects Completed', value: 10, icon: Code2, suffix: '+' },
  { label: 'Skills Mastered', value: 15, icon: Briefcase, suffix: '+' },
  { label: 'Certifications', value: 4, icon: Award, suffix: '' },
  { label: 'Problem Solving', value: 100, icon: Users, suffix: '+' },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export const About = () => {
  return (
    <SectionWrapper id="about" className="bg-slate-50 dark:bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000" />
              <img
                src={profile}
                alt="Abhay Kumar"
                className="rounded-3xl shadow-2xl relative z-10 w-full max-w-md mx-auto object-cover aspect-4/5 grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-8 -right-8 glass dark:glass-dark p-8 rounded-2xl z-20 hidden md:block border border-white/10"
              >
                <p className="text-blue-500 font-black text-3xl mb-1 tracking-tighter">ASPIRING</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-widest">MERN Developer</p>
              </motion.div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
          </motion.div>

          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-blue-500 font-bold tracking-[0.2em] uppercase mb-6 text-sm">About Me</h2>
              <h3 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tighter">
                MERN Stack & <br />
                <span className="text-slate-400">Backend Specialist</span>
              </h3>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed font-light">
                Aspiring MERN Stack and Backend Developer with a strong foundation in web development and computer science. 
                Skilled in building responsive web applications, developing RESTful APIs, and managing databases.
              </p>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-light">
                Passionate about problem-solving and eager to contribute to innovative teams while continuously learning and growing. 
                I enjoy exploring new technologies and building personal projects that solve real-world problems.
              </p>

              <div className="grid grid-cols-2 gap-10">
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-3 text-blue-500">
                      <stat.icon size={20} />
                      <span className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">
                        <Counter value={stat.value} suffix={stat.suffix} />
                      </span>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-500">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
