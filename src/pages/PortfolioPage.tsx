import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaPython, FaReact, FaDatabase, FaCode, FaWordpress } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript } from 'react-icons/si';

// Project Data
const projects = [
    {
        id: 'lifelink',
        title: 'LifeLink',
        category: 'HealthTech',
        image: 'from-red-900 to-black', 
        description: 'A comprehensive Blood Bank Management System designed to bridge the gap between donors and recipients. It manages inventory, donor records, and requests in real-time, ensuring life-saving resources are available when needed.',
        features: ['Real-time Inventory Tracking', 'Donor Management', 'Emergency Request System', 'Secure Admin Dashboard'],
        tech: [
            { name: 'React', icon: FaReact },
            { name: 'Node.js', icon: FaDatabase },
            { name: 'Tailwind', icon: SiTailwindcss },
        ],
        link: '#',
        github: '#'
    },
    {
        id: 'purion',
        title: 'Purion',
        category: 'E-commerce',
        image: 'from-blue-900 to-black',
        description: 'A premium e-commerce platform for high-end water filtration systems. Features include product catalog, cart management, and order processing, designed to drive sales and enhance brand value.',
        features: ['Custom Product Catalog', 'Cart & Checkout', 'Admin Panel', 'Responsive Design'],
        tech: [
            { name: 'React', icon: FaReact },
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'Tailwind', icon: SiTailwindcss },
        ],
        link: 'https://purion.pk',
        github: '#'
    },
    {
        id: 'pentapure',
        title: 'PentaPure',
        category: 'Business',
        image: 'from-cyan-900 to-black',
        description: 'Business management system for PentaPure.net, streamlining operations and sales for water purification solutions. It handles large-scale data and provides actionable insights.',
        features: ['Business Logic Integration', 'Data Analytics', 'CRM Features'],
        tech: [
            { name: 'WordPress', icon: FaWordpress }, 
            { name: 'PHP', icon: FaCode },
        ],
        link: 'https://pentapure.net',
        github: '#'
    },
    {
        id: 'livepure',
        title: 'LivePure',
        category: 'E-commerce',
        image: 'from-green-900 to-black',
        description: 'Another successful venture in the water filtration market, LivePure focuses on accessibility and clean design. It provides a seamless shopping experience for customers.',
        features: ['User-friendly Interface', 'Fast Loading Speeds', 'SEO Optimized'],
        tech: [
            { name: 'React', icon: FaReact },
            { name: 'Tailwind', icon: SiTailwindcss },
        ],
        link: '#',
        github: '#'
    },
    {
        id: 'inventory-gui',
        title: 'Inventory Portal',
        category: 'Desktop App',
        image: 'from-yellow-900 to-black',
        description: 'A robust Desktop GUI application for managing warehouse inventory, tracking stock levels, and generating reports. Built with Python for reliability and speed.',
        features: ['Stock Tracking', 'Report Generation', 'User Authentication', 'Database Integration'],
        tech: [
            { name: 'Python', icon: FaPython },
            { name: 'Tkinter', icon: FaCode },
            { name: 'SQL', icon: FaDatabase },
        ],
        link: '#',
        github: '#'
    },
    {
        id: 'admission-gui',
        title: 'Admission Portal',
        category: 'Desktop App',
        image: 'from-purple-900 to-black',
        description: 'An automated admission management system for educational institutions, handling student records and fee processing. Simplifies the complex admission workflow.',
        features: ['Student Records', 'Fee Management', 'Search & Filter', 'Data Export'],
        tech: [
            { name: 'Python', icon: FaPython },
            { name: 'CustomTkinter', icon: FaPython },
        ],
        link: '#',
        github: '#'
    }
];

const PortfolioPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const projectId = searchParams.get('project');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    if (projectId) {
      const project = projects.find(p => p.id === projectId);
      if (project) setSelectedProject(project);
    } else {
      setSelectedProject(null);
    }
  }, [projectId]);

  const closeModal = () => {
    setSearchParams({});
    setSelectedProject(null);
  };

  const openProject = (id: string) => {
      setSearchParams({ project: id });
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 container mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Selected <span className="text-primary">Works</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of my technical projects, ranging from full-stack web applications to complex Python GUI tools.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
            <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => openProject(project.id)}
                className="group cursor-pointer bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] hover:-translate-y-2"
            >
                {/* Image Placeholder */}
                <div className={`h-48 bg-gradient-to-br ${project.image} relative overflow-hidden group-hover:scale-105 transition-transform duration-700`}>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
                    <div className="absolute bottom-4 left-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-white/80 bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/10">
                            {project.category}
                        </span>
                    </div>
                </div>
                
                <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-gray-400 text-sm line-clamp-2 mb-4">{project.description}</p>
                    <div className="flex gap-2 text-gray-500">
                        {project.tech.map((T, i) => (
                            <T.icon key={i} className="text-xl" />
                        ))}
                    </div>
                </div>
            </motion.div>
        ))}
      </div>

      <Modal isOpen={!!selectedProject} onClose={closeModal} title={selectedProject?.title}>
        {selectedProject && (
            <div className="space-y-8">
                {/* Modal Header Image */}
                <div className={`w-full h-64 md:h-80 bg-gradient-to-br ${selectedProject.image} rounded-2xl flex items-center justify-center relative overflow-hidden`}>
                     <div className="absolute inset-0 bg-black/30"></div>
                     <h2 className="text-4xl md:text-6xl font-bold text-white/20 uppercase tracking-widest">{selectedProject.title}</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-primary mb-3">Project Overview</h3>
                            <p className="text-gray-300 leading-relaxed text-lg">{selectedProject.description}</p>
                        </div>
                        
                        {selectedProject.features && (
                            <div>
                                <h3 className="text-xl font-bold text-primary mb-3">Key Features</h3>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {selectedProject.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2 text-gray-300">
                                            <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                            <h3 className="text-lg font-bold mb-4">Technologies</h3>
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.tech.map((t, i) => (
                                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-black/40 rounded-lg text-sm border border-white/5 text-gray-300">
                                        <t.icon className="text-primary" />
                                        {t.name}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-black font-bold rounded-xl hover:bg-white transition-colors">
                                <FaExternalLinkAlt /> Visit Website
                            </a>
                            <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 border border-white/10 transition-colors">
                                <FaGithub /> View Code
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </Modal>
    </div>
  );
};

export default PortfolioPage;
