import { motion } from 'motion/react';
import { 
  Database, 
  Layout, 
  Server, 
  Smartphone, 
  Terminal, 
  Globe, 
  Cpu, 
  Cloud 
} from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: [
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'React.js', level: 85 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Bootstrap', level: 88 },
    ],
  },
  {
    title: 'Backend & Database',
    icon: Server,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 88 },
      { name: 'MongoDB', level: 82 },
      { name: 'MySQL', level: 80 },
      { name: 'SQL', level: 85 },
    ],
  },
  {
    title: 'Languages & Tools',
    icon: Terminal,
    skills: [
      { name: 'C++', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'Git / GitHub', level: 90 },
      { name: 'Postman', level: 85 },
      { name: 'Operating Systems', level: 78 },
    ],
  },
  {
    title: 'Core Subjects',
    icon: Globe,
    skills: [
      { name: 'DBMS', level: 85 },
      { name: 'Computer Networks', level: 80 },
      { name: 'Problem Solving', level: 88 },
      { name: 'RESTful APIs', level: 85 },
      { name: 'System Design', level: 70 },
    ],
  },
];

const SkillBar = ({ name, level, index }: { name: string; level: number; index: number; key?: any }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 tracking-tight">{name}</span>
        <span className="text-sm font-black text-blue-500">{level}%</span>
      </div>
      <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
        />
      </div>
    </div>
  );
};

export const Skills = () => {
  return (
    <SectionWrapper id="skills" className="bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-500 font-bold tracking-[0.2em] uppercase mb-6 text-sm"
          >
            My Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter"
          >
            Technical <span className="text-slate-400">Skill Set</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400 font-light"
          >
            I've mastered a diverse range of technologies to build robust and scalable 
            applications. Here's a breakdown of my technical proficiency.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.8 }}
              className="glass dark:glass-dark p-10 rounded-3xl border border-white/5"
            >
              <div className="flex items-center gap-5 mb-10">
                <div className="p-4 rounded-2xl bg-blue-600/10 text-blue-500">
                  <category.icon size={28} />
                </div>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">
                  {category.title}
                </h4>
              </div>
              <div className="space-y-2">
                {category.skills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    name={skill.name} 
                    level={skill.level} 
                    index={index} 
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
