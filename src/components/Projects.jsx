import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: "RasoiAI",
      desc: "AI-powered culinary assistant that suggests creative gourmet recipes using leftover ingredients. Features smart diet filtering, automated chef instructions, and a personalized digital kitchen companion.",
      tech: ["React", "FastAPI", "Python", "NLP", "Transformers"],
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
      github: "https://github.com/Anvior15792/RasoiAI",
      demo: "https://rasoi-ai-lovat.vercel.app"
    },
    {
      title: "Vedix AI",
      desc: "AI-powered educational platform that classifies question difficulty levels and generates intelligent answers using machine learning and NLP. Includes PDF/PPT summarization and adaptive learning support.",
      tech: ["React", "FastAPI", "Python", "NLP", "Transformers"],
      img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop",
      github: "https://github.com/yourusername/vedix",
      demo: "https://your-project-link.com",
      inProgress: true
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="flex flex-col items-center"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold mb-2">Featured Projects</motion.h2>
          <motion.div variants={itemVariants} className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mb-16"></motion.div>

          <div className={`grid gap-8 w-full ${projects.length === 1 ? 'max-w-md mx-auto grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
            {projects.map((project, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className="glass rounded-3xl overflow-hidden flex flex-col group glass-hover"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-end p-6 gap-4">
                    <a 
                      href={project.github} 
                      target={project.github !== '#' ? "_blank" : undefined} 
                      rel={project.github !== '#' ? "noopener noreferrer" : undefined}
                      className="w-10 h-10 rounded-full bg-white text-dark flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                    >
                      <FiGithub size={20} />
                    </a>
                    <a 
                      href={project.demo} 
                      target={project.demo !== '#' ? "_blank" : undefined} 
                      rel={project.demo !== '#' ? "noopener noreferrer" : undefined}
                      className="w-10 h-10 rounded-full bg-white text-dark flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"
                    >
                      <FiExternalLink size={20} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    {project.inProgress && (
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm mb-6 flex-grow">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-secondary border border-primary/20">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Responsive Stylish Action Buttons */}
                  <div className="flex gap-4 mt-6 pt-6 border-t border-white/10">
                    <a
                      href={project.github}
                      target={project.github !== '#' ? "_blank" : undefined}
                      rel={project.github !== '#' ? "noopener noreferrer" : undefined}
                      className="flex-1 py-2.5 px-4 rounded-full border border-white/20 hover:border-primary/50 text-slate-200 hover:text-white bg-white/5 hover:bg-primary/20 flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg hover:shadow-primary/20"
                    >
                      <FiGithub size={16} />
                      GitHub
                    </a>
                    {project.inProgress ? (
                      <div
                        className="flex-1 py-2.5 px-4 rounded-full border border-white/10 text-slate-500 bg-white/2 flex items-center justify-center gap-2 text-sm font-semibold cursor-not-allowed select-none"
                        title="Website is currently in progress"
                      >
                        <FiExternalLink size={16} />
                        In Progress
                      </div>
                    ) : (
                      <a
                        href={project.demo}
                        target={project.demo !== '#' ? "_blank" : undefined}
                        rel={project.demo !== '#' ? "noopener noreferrer" : undefined}
                        className="flex-1 py-2.5 px-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white hover:from-primary/90 hover:to-secondary/90 flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg hover:shadow-secondary/20"
                      >
                        <FiExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
