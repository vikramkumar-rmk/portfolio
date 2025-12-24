import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { ArrowDown, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESUME_LINK } from '../constants';

const ROLES = [
  "Software Developer",
  "Cloud Enthusiast",
  "React Engineer",
  "Problem Solver"
];

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const currentRole = ROLES[roleIndex];
      
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(currentRole.substring(0, text.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && text === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, typingSpeed]);

  const [isLoadingResume, setIsLoadingResume] = useState(false);
  
  const handleDownloadResume = () => {
    setIsLoadingResume(true);
    // Simulate loading/preparing download
    setTimeout(() => {
        const link = document.createElement('a');
        link.href = RESUME_LINK;
        link.download = 'Vikram_Kumar_R_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsLoadingResume(false);
    }, 1500);
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900 dark:bg-navy-900 bg-slate-50">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-400/20 rounded-full blur-[100px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-blue-600/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] bg-purple-600/20 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <h2 className="text-accent-400 font-medium tracking-wider mb-4 uppercase text-sm sm:text-base">Hello, Welcome to my portfolio</h2>
            <h1 className="text-5xl sm:text-7xl font-bold font-heading text-slate-900 dark:text-white mb-6">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-blue-600">Vikram Kumar R</span>
            </h1>
        </motion.div>

        <motion.div 
            className="h-16 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="text-2xl sm:text-4xl text-slate-600 dark:text-slate-300 font-light">
            I am a <span className="font-semibold text-slate-800 dark:text-white border-b-2 border-accent-400 pb-1">{text}</span>
            <span className="animate-pulse">|</span>
          </span>
        </motion.div>

        <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
        >
          <button 
            onClick={handleDownloadResume}
            disabled={isLoadingResume}
            className="group relative px-8 py-3 bg-accent-400 text-navy-900 font-bold rounded-full overflow-hidden shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] hover:scale-105"
          >
            <span className={`relative z-10 flex items-center gap-2 ${isLoadingResume ? 'opacity-0' : 'opacity-100'}`}>
              <Download size={20} /> Download Resume
            </span>
            {isLoadingResume && (
                <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="w-5 h-5 border-2 border-navy-900 border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}
            <div className="absolute inset-0 bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </button>
          
          <Link to="projects" smooth={true} duration={500} offset={-80}>
            <button className="px-8 py-3 border border-slate-400 dark:border-white/20 text-slate-700 dark:text-white rounded-full font-medium hover:bg-white/5 transition-all hover:border-accent-400 hover:text-accent-400">
              View My Work
            </button>
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer z-10">
        <Link to="skills" smooth={true} duration={500} offset={-80}>
            <ArrowDown className="text-slate-400 hover:text-accent-400 transition-colors" size={32} />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
