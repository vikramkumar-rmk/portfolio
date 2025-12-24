import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative rounded-2xl overflow-hidden bg-white dark:bg-navy-800 shadow-xl border border-slate-200 dark:border-white/10"
    >
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-navy-900/40 group-hover:bg-navy-900/10 transition-all duration-500 z-10"></div>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Overlay Action Buttons */}
        <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20 flex gap-4 bg-gradient-to-t from-navy-900 to-transparent">
            {project.link && (
                 <a 
                 href={project.link}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="p-2 bg-accent-400 text-navy-900 rounded-full hover:scale-110 transition-transform"
                 title="View Live"
               >
                 <ExternalLink size={20} />
               </a>
            )}
             <a 
            href="https://github.com" // Assuming github link logic
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-navy-700 text-white rounded-full hover:bg-navy-600 hover:scale-110 transition-transform"
            title="View Code"
          >
            <Github size={20} />
          </a>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-accent-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span 
              key={tech} 
              className="px-3 py-1 text-xs font-medium bg-slate-100 dark:bg-navy-900 text-slate-600 dark:text-accent-400 rounded-full border border-slate-200 dark:border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-slate-100 dark:bg-navy-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Featured <span className="text-accent-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-accent-400 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A showcase of my recent work, highlighting my ability to solve complex problems with code.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
