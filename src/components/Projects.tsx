import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';

const projects = [
  {
    title: 'Home Service Booking Web App',
    description: 'A full-stack MERN application featuring a multi-step booking system, secure JWT authentication, and real-time updates using Socket.io.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    tags: ['MERN', 'JWT', 'Socket.io', 'Tailwind'],
    github: 'https://github.com/Abhaykumar10773',
    demo: '#',
  },
  {
    title: 'PHP Form Management System',
    description: 'A robust CRUD application built with PHP and MySQL for efficient form data management, featuring server-side validation and secure database integration.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    tags: ['PHP', 'MySQL', 'CRUD', 'Bootstrap'],
    github: 'https://github.com/Abhaykumar10773',
    demo: '#',
  },
  {
    title: 'Future Project Placeholder',
    description: 'An upcoming innovative project focusing on advanced backend architectures and scalable system design. Stay tuned for updates!',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    tags: ['Next.js', 'PostgreSQL', 'Docker'],
    github: '#',
    demo: '#',
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number; key?: any }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-white/5"
    >
      <div className="relative h-80 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
          <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="p-4 bg-white text-slate-950 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              <Github size={24} />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="p-4 bg-white text-slate-950 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              <ExternalLink size={24} />
            </a>
          </div>
        </div>
      </div>
      <div className="p-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <h4 className="text-3xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter group-hover:text-blue-500 transition-colors">
          {project.title}
        </h4>
        <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-light line-clamp-3">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <SectionWrapper id="projects" className="bg-slate-50 dark:bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-500 font-bold tracking-[0.2em] uppercase mb-6 text-sm"
          >
            My Portfolio
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter"
          >
            Featured <span className="text-slate-400">Projects</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400 font-light"
          >
            A selection of my recent work, showcasing my ability to build 
            complex applications from scratch with modern tools.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-24 text-center"
        >
          <div className="p-12 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[3rem] mb-12">
            <h4 className="text-2xl font-black text-slate-400 dark:text-slate-600 mb-4 tracking-tighter uppercase">More Projects Coming Soon</h4>
            <p className="text-lg text-slate-400 dark:text-slate-600 font-light">I'm currently working on some exciting new applications. Check back later!</p>
          </div>
          <motion.a
            href="https://github.com/Abhaykumar10773"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-10 py-5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 rounded-full font-bold transition-all"
          >
            <span>View More on GitHub</span>
            <Github size={24} />
          </motion.a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
