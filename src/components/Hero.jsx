import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative pt-20 pb-10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 flex flex-col space-y-6"
        >
          <div className="inline-block px-4 py-2 rounded-full glass border border-primary/30 text-primary text-sm font-medium w-fit mb-2">
            <span className="animate-pulse mr-2">●</span> Available for work
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <br />
            <span className="text-gradient drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">Vennapusa Abinaya Reddy</span>
          </h1>
          
          <div className="text-2xl md:text-3xl font-display font-semibold text-slate-300 h-12">
            <TypeAnimation
              sequence={[
                'AI Developer', 2000,
                'ML Enthusiast', 2000,
                'Problem Solver', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>
          
          <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
            I am a Computer Science student passionate about building intelligent systems, solving real-world problems, and creating innovative tech solutions.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all transform hover:-translate-y-1">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full glass border border-white/20 text-white font-medium hover:bg-white/10 transition-all transform hover:-translate-y-1">
              Contact Me
            </a>
          </div>

          <div className="flex items-center space-x-5 pt-8">
            {[
              { icon: <FiGithub size={22} />, href: "https://github.com/Anvior15792", label: "GitHub" },
              { icon: <FiLinkedin size={22} />, href: "https://www.linkedin.com/in/v-abinaya-reddy-b4b399395", label: "LinkedIn" },
              { icon: <FileText size={22} />, href: "/resume.pdf", label: "Resume" }
            ].map((social, idx) => (
              <div key={idx} className="relative group">
                <motion.a
                  whileHover={{ scale: 1.1, y: -3 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 flex items-center justify-center rounded-full glass text-slate-300 hover:text-primary hover:border-primary/50 transition-all shadow-[0_0_10px_rgba(99,102,241,0.15)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] border border-white/10"
                >
                  {social.icon}
                </motion.a>
                {/* Premium Animated Tooltip */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out px-3 py-1.5 bg-slate-950/95 border border-primary/30 text-slate-200 text-xs font-semibold rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.25)] backdrop-blur-md z-30 whitespace-nowrap">
                  {social.label}
                  {/* Tooltip Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-950/95"></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Content - Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 mt-16 md:mt-0 flex justify-center relative"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/40 to-secondary/40 blur-3xl opacity-60 animate-pulse"></div>
            <motion.div 
              className="absolute inset-0 rounded-full glass border border-white/20 flex items-center justify-center overflow-hidden premium-glow animate-float group cursor-default"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex flex-col items-center justify-center">
                <span className="text-7xl md:text-9xl font-extrabold text-white tracking-tighter neon-text-blue select-none">
                  AB
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -20, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 -left-6 glass px-4 py-3 rounded-2xl flex items-center gap-3"
            >
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="font-medium text-sm">Python</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-20 -right-6 glass px-4 py-3 rounded-2xl flex items-center gap-3"
            >
              <div className="w-3 h-3 rounded-full bg-secondary"></div>
              <span className="font-medium text-sm">React</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
