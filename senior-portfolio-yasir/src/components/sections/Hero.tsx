import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '@/assets/image_w1050_h586_hero_bg.jpeg';
import profileImg from '@/assets/profile.jpeg';

export const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

export const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export const WhatsappIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.031 0C5.39 0 0 5.39 0 12.031c0 2.125.553 4.195 1.605 6.012L.031 24l6.104-1.597c1.764.962 3.755 1.474 5.896 1.474 6.64 0 12.031-5.39 12.031-12.031S18.672 0 12.031 0zm3.844 17.387c-.161.455-.939.873-1.32.914-.383.04-1.026.115-3.32-.828-2.766-1.137-4.542-4.004-4.678-4.187-.137-.183-1.117-1.488-1.117-2.84 0-1.352.711-2.015.962-2.296.25-.282.544-.352.723-.352.179 0 .358 0 .509.008.156.008.363-.059.57.455.207.514.711 1.733.774 1.859.062.127.104.275.021.459-.083.183-.125.297-.25.438-.125.14-.26.311-.375.438-.124.126-.261.268-.114.52.146.252.651 1.076 1.396 1.716.962.825 1.76 1.08 1.996 1.198.236.118.375.097.516-.062.14-.16.608-.71.774-.954.166-.244.331-.202.553-.118.221.084 1.401.663 1.642.782.24.119.401.178.46.275.059.097.059.562-.102 1.017z"/>
  </svg>
);

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="Hero Background" className="w-full h-full object-cover object-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-background" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            Available for new opportunities
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Hi, I'm <span className="text-gradient">Yasir Ali</span>
          </h1>
          <h2 className="text-2xl lg:text-3xl font-medium text-gray-300 mb-8">
            Senior Full Stack Developer & System Architect
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl leading-relaxed">
            I specialize in building scalable, high-performance web applications and designing robust system architectures. With expertise in React, Node.js, and cloud infrastructure, I transform complex problems into elegant digital solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start w-full">
            <a href="#projects" className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all group">
              View My Work
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 rounded-lg glass hover:bg-white/10 text-white font-medium transition-all group">
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6 mt-12 justify-center md:justify-start">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all p-2 rounded-full glass-dark">
              <GithubIcon className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all p-2 rounded-full glass-dark">
              <LinkedinIcon className="w-6 h-6" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 hover:scale-110 transition-all p-2 rounded-full glass-dark">
              <FacebookIcon className="w-6 h-6" />
            </a>
            <a href="https://wa.me/03444157654" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-green-500 hover:scale-110 transition-all p-2 rounded-full glass-dark">
              <WhatsappIcon className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-1/2 flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 blur-2xl opacity-40 animate-pulse"></div>
            <div className="absolute inset-2 rounded-full glass-dark border-4 border-white/10 overflow-hidden shadow-2xl">
              <img 
                src={profileImg} 
                alt="Yasir Ali" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" 
              />
            </div>
            
            {/* Floating badges */}
            <div className="absolute -left-6 top-1/4 glass-dark px-4 py-2 rounded-xl border border-white/10 shadow-lg flex items-center gap-2 animate-bounce" style={{ animationDuration: '3s' }}>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span className="text-sm font-medium text-white">Open to Work</span>
            </div>
            
            <div className="absolute -right-6 bottom-1/4 glass-dark px-4 py-2 rounded-xl border border-white/10 shadow-lg flex items-center gap-2 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <span className="text-xl">🚀</span>
              <span className="text-sm font-medium text-white">Full Stack Expert</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
