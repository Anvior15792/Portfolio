import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiMonitor } from 'react-icons/fi';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const cards = [
    {
      icon: <FiCode className="w-8 h-8 text-primary" />,
      title: "Core Skills",
      desc: "Python, Java, HTML, CSS, JavaScript",
    },
    {
      icon: <FiCpu className="w-8 h-8 text-secondary" />,
      title: "Specialization",
      desc: "Machine Learning, Deep Learning, AI Systems",
    },
    {
      icon: <FiMonitor className="w-8 h-8 text-indigo-400" />,
      title: "Interests",
      desc: "Research, Innovation, Web Development",
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="flex flex-col items-center"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold mb-2">About Me</motion.h2>
          <motion.div variants={itemVariants} className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mb-12"></motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="glass p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full group-hover:bg-primary/40 transition-all duration-500"></div>
              
              <h3 className="text-2xl font-bold mb-4 text-white">Background</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                As a Computer Science student, I am deeply passionate about Artificial Intelligence, Machine Learning, and innovation. I thrive on the challenge of developing intelligent systems and solving complex problems that have a real-world impact.
              </p>
              <p className="text-slate-300 leading-relaxed">
                My journey bridges the gap between sophisticated backend AI logic and intuitive, user-friendly front-end web development, allowing me to build comprehensive, impactful software solutions.
              </p>
            </motion.div>

            <motion.div variants={containerVariants} className="grid sm:grid-cols-2 gap-6">
              {cards.map((card, idx) => (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  className={`glass p-6 rounded-2xl glass-hover flex flex-col items-start ${idx === 2 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="p-3 rounded-xl bg-white/5 mb-4">
                    {card.icon}
                  </div>
                  <h4 className="text-xl font-semibold mb-2">{card.title}</h4>
                  <p className="text-slate-400 text-sm">{card.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
