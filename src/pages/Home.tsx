import { Hero } from '../components/Hero';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCode, FaLaptopCode, FaServer } from 'react-icons/fa';

const Home = () => {
  // const { t } = useTranslation();

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="bg-dark min-h-screen">
      <Hero />

      {/* Featured Skills Teaser */}
      <section className="py-20 container mx-auto px-4">
        <motion.div {...fadeIn} className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4"><span className="text-primary">Technical</span> Expertise</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Mastering the modern web stack and beyond.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
             <motion.div {...fadeIn} className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-primary/50 transition-colors">
                <FaCode className="text-4xl text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Frontend</h3>
                <p className="text-gray-400">React, TypeScript, Tailwind CSS, Framer Motion.</p>
             </motion.div>
             <motion.div {...fadeIn} transition={{delay: 0.1}} className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-primary/50 transition-colors">
                <FaServer className="text-4xl text-purple-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Backend & Data</h3>
                <p className="text-gray-400">Python, SQL, MS Access, Business Logic.</p>
             </motion.div>
             <motion.div {...fadeIn} transition={{delay: 0.2}} className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-primary/50 transition-colors">
                <FaLaptopCode className="text-4xl text-pink-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Projects</h3>
                <p className="text-gray-400">Full-stack applications, Automation, GUI Tools.</p>
             </motion.div>
        </div>
        
        <div className="text-center">
             <Link to="/skills" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors uppercase tracking-widest text-sm font-bold">
                View All Skills <FaArrowRight />
             </Link>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 bg-white/5 border-y border-white/5">
         <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
                <h2 className="text-3xl font-bold mb-6">About <span className="text-primary">Me</span></h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                    I am a B.Sc Applied Computing student at UET Lahore and the founder of multiple ventures including Purion and LivePure. I blend technical expertise with business acumen to build software that solves real-world problems.
                </p>
                <Link to="/about" className="px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary hover:text-black transition-all duration-300 inline-block font-medium">
                    Read My Story
                </Link>
            </motion.div>
            <motion.div {...fadeIn} transition={{delay: 0.2}} className="relative">
                {/* Decorative Elements */}
                 <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-600/20 blur-2xl rounded-full opacity-50"></div>
                 <div className="relative bg-black/50 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
                    <h3 className="text-2xl font-bold mb-4">Entrepreneur & Developer</h3>
                    <ul className="space-y-3 text-gray-400">
                        <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span> Founder of Purion & LivePure</li>
                        <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span> Full-Stack Developer</li>
                        <li className="flex items-center gap-2"><span className="w-2 h-2 bg-primary rounded-full"></span> Python Specialist</li>
                    </ul>
                 </div>
            </motion.div>
         </div>
      </section>

      {/* Projects Teaser */}
      <section className="py-20 container mx-auto px-4">
        <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
            {/* Project 1 Placeholder */}
             <Link to="/portfolio?project=lifelink" className="group block bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-500">
                <div className="h-48 bg-gray-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                    {/* Placeholder for image */}
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-500">LifeLink Image</div>
                </div>
                <div className="p-6 relative z-20">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">LifeLink</h3>
                    <p className="text-sm text-gray-400">Blood Bank Management System</p>
                </div>
             </Link>

             {/* Project 2 Placeholder */}
             <Link to="/portfolio?project=purion" className="group block bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-500">
                <div className="h-48 bg-gray-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                     <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-500">Purion Image</div>
                </div>
                <div className="p-6 relative z-20">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Purion</h3>
                    <p className="text-sm text-gray-400">E-commerce Platform</p>
                </div>
             </Link>

             {/* Project 3 Placeholder */}
             <Link to="/portfolio?project=pentapure" className="group block bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-500">
                <div className="h-48 bg-gray-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                     <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-500">PentaPure Image</div>
                </div>
                <div className="p-6 relative z-20">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">PentaPure</h3>
                    <p className="text-sm text-gray-400">Business Management System</p>
                </div>
             </Link>
        </div>

        <div className="text-center">
             <Link to="/portfolio" className="bg-primary text-black px-8 py-3 rounded-full font-bold hover:bg-white transition-colors inline-block">
                View Full Portfolio
             </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
