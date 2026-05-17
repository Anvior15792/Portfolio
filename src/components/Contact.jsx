import { motion } from 'framer-motion';
import { FiFileText, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-2"
          >
            Get In Touch
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          
          {/* Left Side - Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold mb-4">Let's build something amazing together!</h3>
              <p className="text-slate-400">
                Feel free to reach out for collaborations, opportunities, or just to say hi. I'm currently open to new opportunities.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: <FiFileText />, title: "Resume", value: "View Resume", href: "/resume.pdf" },
                { icon: <FiLinkedin />, title: "LinkedIn", value: "v-abinaya-reddy-b4b399395", href: "https://www.linkedin.com/in/v-abinaya-reddy-b4b399395" },
                { icon: <FiGithub />, title: "GitHub", value: "Anvior15792", href: "https://github.com/Anvior15792" },
              ].map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href} 
                  target={item.title === "Resume" || item.title === "LinkedIn" || item.title === "GitHub" ? "_blank" : undefined}
                  rel={item.title === "Resume" || item.title === "LinkedIn" || item.title === "GitHub" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 rounded-full glass border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.1)] group-hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                    <span className="text-2xl">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-sm text-slate-400 mb-1">{item.title}</h4>
                    <p className="text-lg font-medium group-hover:text-primary transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 glass p-8 md:p-10 rounded-3xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 font-medium">Your Name</label>
                  <input type="text" className="w-full bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-white placeholder:text-slate-600" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 font-medium">Your Email</label>
                  <input type="email" className="w-full bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-white placeholder:text-slate-600" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-slate-400 font-medium">Subject</label>
                <input type="text" className="w-full bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-white placeholder:text-slate-600" placeholder="Project Collaboration" />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-400 font-medium">Message</label>
                <textarea rows="5" className="w-full bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-white placeholder:text-slate-600 resize-none" placeholder="Tell me about your project..."></textarea>
              </div>

              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-shadow transform hover:-translate-y-1">
                Send Message <FiSend />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
