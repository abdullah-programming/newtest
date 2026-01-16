import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24 px-4 pb-20 container mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
            About <span className="text-primary">Me</span>
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            I am Muhammad Abdullah, a visionary tech entrepreneur and a Computer Science student at UET Lahore. My journey is defined by a passion for solving real-world problems through code and business innovation.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <span className="p-2 bg-white/5 rounded-lg text-primary"><FaGraduationCap /></span> 
                  Education
              </h2>
              <div className="pl-6 border-l-2 border-primary/20 space-y-8">
                  <div className="relative">
                      <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(0,212,255,0.5)]"></span>
                      <h3 className="text-xl font-bold text-white">B.Sc Applied Computing</h3>
                      <p className="text-primary text-sm mb-2">UET Lahore | 2024 - Present</p>
                      <p className="text-gray-400">Current 1st Semester student, focusing on core computing principles and software engineering.</p>
                  </div>
              </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <span className="p-2 bg-white/5 rounded-lg text-primary"><FaBriefcase /></span> 
                  Experience
              </h2>
              <div className="pl-6 border-l-2 border-primary/20 space-y-8">
                  <div className="relative">
                      <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(0,212,255,0.5)]"></span>
                      <h3 className="text-xl font-bold text-white">Founder & Manager</h3>
                      <p className="text-primary text-sm mb-2">Purion, LivePure, PentaPure | 2021 - Present</p>
                      <p className="text-gray-400">Founded and currently managing three successful RO Filter brands. Overseeing E-commerce operations, business marketing, and digital transformation.</p>
                  </div>
                   <div className="relative">
                      <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-white/20"></span>
                      <h3 className="text-xl font-bold text-white">Full-Stack Developer</h3>
                      <p className="text-primary text-sm mb-2">Freelance | 2022 - Present</p>
                      <p className="text-gray-400">Developing custom software solutions, including Inventory Management Systems, E-commerce platforms, and Automation tools using Python and React.</p>
                  </div>
              </div>
          </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12"
      >
          <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div>
                  <h3 className="text-4xl font-bold text-white mb-2">3+</h3>
                  <p className="text-primary uppercase tracking-widest text-sm">Brands Managed</p>
              </div>
              <div className="pt-8 md:pt-0">
                  <h3 className="text-4xl font-bold text-white mb-2">10+</h3>
                  <p className="text-primary uppercase tracking-widest text-sm">Major Projects</p>
              </div>
              <div className="pt-8 md:pt-0">
                  <h3 className="text-4xl font-bold text-white mb-2">100%</h3>
                  <p className="text-primary uppercase tracking-widest text-sm">Client Satisfaction</p>
              </div>
          </div>
      </motion.div>
    </div>
  );
};

export default AboutPage;
