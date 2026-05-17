import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiStar, FiCode, FiTerminal } from 'react-icons/fi';

const Experience = () => {
  const experiences = [
    {
      icon: <FiStar size={24} />,
      title: "TEDx - Event Management Member",
      date: "2024 - 2025",
      desc: "Participated in the TEDx Event Management Team at S-VYASA University, supporting the organization and execution of university TEDx events through coordination, communication, and operational management."
    },
    {
      icon: <FiCode size={24} />,
      title: "C Programming Certification",
      date: "2025",
      desc: "Successfully completed certification in C Programming with strong understanding of problem solving, programming fundamentals, data types, loops, functions, arrays, pointers, and basic data structures."
    },
    {
      icon: <FiTerminal size={24} />,
      title: "Python Programming Certification",
      date: "2025",
      desc: "Completed Python Programming certification with knowledge in Python fundamentals, OOP concepts, file handling, automation, libraries, and basic application development."
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-2"
          >
            Experience & Achievements
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
          ></motion.div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-[28px] md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-white/10"></div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 md:-ml-4 top-2 md:top-1/2 md:-mt-4 w-8 h-8 rounded-full bg-dark border-4 border-primary z-10 shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} w-full`}>
                  <div className="glass p-8 rounded-3xl glass-hover relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[40px] rounded-full group-hover:bg-primary/20 transition-colors"></div>
                    
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white mb-6 shadow-lg">
                      {exp.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <p className="text-secondary font-medium text-sm mb-4">{exp.date}</p>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      {exp.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
