import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';
import { CERTIFICATIONS } from '../constants';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-navy-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Licences & <span className="text-accent-400">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-accent-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card relative p-8 rounded-2xl hover:shadow-[0_0_20px_rgba(0,212,255,0.15)] transition-all duration-300 group border-l-4 border-l-accent-400"
            >
              <div className="absolute top-4 right-4 text-slate-200 dark:text-navy-700 opacity-10 group-hover:opacity-20 transition-opacity">
                <Award size={64} />
              </div>
              
              <div className="flex items-start gap-4 mb-4">
                <div className="p-2 bg-green-500/10 rounded-full text-green-500">
                  <CheckCircle size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-accent-400 transition-colors">
                        {cert.name}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">{cert.organization}</p>
                </div>
              </div>
              
              <div className="flex justify-between items-end mt-6 border-t border-slate-200 dark:border-white/10 pt-4">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-500">Issued: {cert.date}</span>
                {/* <button className="text-xs font-semibold text-accent-400 hover:text-white transition-colors">View Credential</button> */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
