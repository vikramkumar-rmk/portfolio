import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-scroll';

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className={`fixed bottom-8 right-8 z-40 transition-all duration-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <Link
        to="hero"
        smooth={true}
        duration={800}
        className="block p-3 rounded-full bg-accent-400 text-navy-900 shadow-[0_0_15px_rgba(0,212,255,0.5)] hover:shadow-[0_0_25px_rgba(0,212,255,0.8)] hover:-translate-y-1 transition-all cursor-pointer"
      >
        <ArrowUp size={24} strokeWidth={3} />
      </Link>
    </div>
  );
};

export default ScrollToTop;
