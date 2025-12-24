import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, MapPin, ArrowUp } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import { Link } from 'react-scroll';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "vikramr2385@gmail.com"; // Placeholder

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-20 bg-slate-900 dark:bg-navy-950 text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-400/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
        >
          {/* Left Column: Heading & Socials */}
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Let's work <br />
              <span className="text-accent-400">together.</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              I'm always open to discussing product design work or partnership opportunities. Feel free to reach out!
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <Mail size={24} className="text-accent-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-500 mb-1">Email Me</p>
                  <div className="flex items-center gap-3">
                    <a href={`mailto:${email}`} className="text-xl font-medium hover:text-accent-400 transition-colors">
                      {email}
                    </a>
                    <button 
                      onClick={handleCopyEmail}
                      className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-slate-400 hover:text-white relative group"
                      aria-label="Copy email"
                    >
                      {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                      {/* Tooltip */}
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        {copied ? "Copied!" : "Copy to clipboard"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <MapPin size={24} className="text-accent-400" />
                </div>
                <div>
                   <p className="text-sm text-slate-500 mb-1">Location</p>
                   <p className="text-lg font-medium">India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Social Profiles */}
          <div className="flex flex-col justify-center">
             <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                Connect on <span className="text-accent-400">Socials</span>
             </h3>
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {SOCIAL_LINKS.map((link, idx) => (
                    <motion.a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent-400/50 hover:bg-white/10 transition-all group flex flex-col items-center justify-center gap-3 text-center"
                    >
                        <div className="text-slate-400 group-hover:text-accent-400 group-hover:scale-110 transition-all duration-300">
                            {link.icon}
                        </div>
                        <span className="text-sm font-medium text-slate-300 group-hover:text-white">{link.platform}</span>
                    </motion.a>
                ))}
             </div>
          </div>
        </motion.div>

        {/* Footer Bottom */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
                © {new Date().getFullYear()} Vikram Kumar R. All rights reserved.
            </p>
            
            <Link to="hero" smooth={true} duration={800} className="cursor-pointer group flex items-center gap-2 text-sm text-slate-400 hover:text-accent-400 transition-colors">
                Back to Top
                <div className="p-2 rounded-full bg-white/5 group-hover:bg-accent-400 group-hover:text-navy-900 transition-colors">
                    <ArrowUp size={16} />
                </div>
            </Link>
        </div>
      </div>
    </section>
  );
};

export default Contact;
