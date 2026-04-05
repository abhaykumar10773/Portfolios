import { motion } from 'motion/react';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';

const experiences = [
  {
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Vision Institute of Technology, Kanpur',
    date: 'Aug 2022 - May 2025',
    description: 'Currently pursuing BCA with a focus on core computer science subjects and modern web technologies. Maintaining a strong academic record.',
    type: 'education',
  },
  {
    title: 'Database Management System Certification',
    organization: 'NPTEL',
    date: '2024',
    description: 'Successfully completed the NPTEL certification in Database Management Systems, gaining in-depth knowledge of SQL and database design.',
    type: 'certification',
  },
  {
    title: 'JavaScript for Beginners',
    organization: 'Infosys Springboard',
    date: '2023',
    description: 'Completed comprehensive training in JavaScript, covering ES6+ features, asynchronous programming, and DOM manipulation.',
    type: 'certification',
  },
  {
    title: 'Intermediate (Science)',
    organization: 'Patel Saraswati Vidya Mandir Inter College, Kanpur',
    date: '2020 - 2022',
    description: 'Completed intermediate education with a focus on Physics, Chemistry, and Mathematics.',
    type: 'education',
  },
  {
    title: 'Python Programming Certification',
    organization: 'Infosys Springboard',
    date: '2023',
    description: 'Gained proficiency in Python programming, including data structures, algorithms, and basic scripting.',
    type: 'certification',
  },
  {
    title: 'Barclays Life Skills Training',
    organization: 'Barclays',
    date: '2023',
    description: 'Participated in life skills training, enhancing communication, teamwork, and professional etiquette.',
    type: 'certification',
  },
  {
    title: 'High School',
    organization: 'G G M Higher Secondary School, Kanpur',
    date: '2018 - 2020',
    description: 'Completed secondary education with a strong foundation in science and mathematics.',
    type: 'education',
  },
];

export const Experience = () => {
  return (
    <SectionWrapper id="experience" className="bg-slate-50 dark:bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-500 font-bold tracking-[0.2em] uppercase mb-6 text-sm"
          >
            My Journey
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter"
          >
            Education & <span className="text-slate-400">Milestones</span>
          </motion.h3>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent transform -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-slate-950 transform -translate-x-1/2 z-10 hidden md:block" />

                <div className="w-full md:w-1/2 px-0 md:px-12">
                  <div className="glass dark:glass-dark p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/30 transition-all duration-500 group shadow-xl">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`p-4 rounded-2xl ${
                        exp.type === 'education' ? 'bg-blue-600/10 text-blue-500' : 'bg-purple-600/10 text-purple-500'
                      }`}>
                        {exp.type === 'education' ? <GraduationCap size={24} /> : <Award size={24} />}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest">
                        <Calendar size={14} />
                        <span>{exp.date}</span>
                      </div>
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter group-hover:text-blue-500 transition-colors">
                      {exp.title}
                    </h4>
                    <p className="text-blue-500 font-bold text-sm mb-4 uppercase tracking-widest">{exp.organization}</p>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
