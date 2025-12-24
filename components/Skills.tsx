import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';
import { Skill } from '../types';

const SkillCard: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-4 rounded-xl flex items-center gap-4 hover:bg-white/10 dark:hover:bg-white/10 transition-colors group cursor-default"
    >
      <div className="p-3 rounded-lg bg-navy-800 dark:bg-navy-700 text-accent-400 group-hover:text-white group-hover:bg-accent-400 transition-colors">
        {skill.icon}
      </div>
      <div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-100">{skill.name}</h3>
        <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{skill.category}</span>
      </div>
    </motion.div>
  );
};

const Skills: React.FC = () => {
  const softSkills = SKILLS.filter(s => s.category === 'soft');
  const languages = SKILLS.filter(s => s.category === 'language');
  const tools = SKILLS.filter(s => s.category === 'tool');

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-navy-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Technical <span className="text-accent-400">Proficiency</span>
          </h2>
          <div className="w-20 h-1 bg-accent-400 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills, programming languages, and tools I use to build scalable solutions.
          </p>
        </motion.div>

        <div className="grid gap-12">
          {/* Languages */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-accent-400 rounded-full"></span> Languages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {languages.map((skill, idx) => (
                <SkillCard key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-blue-500 rounded-full"></span> Tools & Cloud
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {tools.map((skill, idx) => (
                <SkillCard key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </div>

           {/* Soft Skills */}
           <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-purple-500 rounded-full"></span> Professional Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {softSkills.map((skill, idx) => (
                <SkillCard key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
