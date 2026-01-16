import { motion } from 'framer-motion';
import { FaPython, FaReact, FaWordpress, FaLaptopCode, FaBriefcase, FaDatabase } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiMysql } from 'react-icons/si';

const skills = [
  {
    category: "Languages & Frameworks",
    items: [
      { name: "Python", icon: FaPython, level: "Expert", color: "text-yellow-400" },
      { name: "React", icon: FaReact, level: "Advanced", color: "text-cyan-400" },
      { name: "TypeScript", icon: SiTypescript, level: "Advanced", color: "text-blue-500" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: "Expert", color: "text-cyan-300" },
    ]
  },
  {
    category: "CMS & Database",
    items: [
      { name: "WordPress", icon: FaWordpress, level: "Expert", color: "text-blue-600" },
      { name: "MS Access", icon: FaDatabase, level: "Advanced", color: "text-red-700" },
      { name: "SQL", icon: SiMysql, level: "Intermediate", color: "text-orange-500" },
    ]
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Business Marketing", icon: FaBriefcase, level: "Expert", color: "text-green-400" },
      { name: "GUI Development", icon: FaLaptopCode, level: "Expert", color: "text-purple-400" },
    ]
  }
];

const SkillsPage = () => {
  return (
    <div className="min-h-screen pt-24 px-4 pb-20 container mx-auto">
       <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Technical <span className="text-primary">Arsenal</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A comprehensive list of the tools and technologies I use to bring ideas to life.
        </p>
      </motion.div>

      <div className="space-y-16">
          {skills.map((section, sIndex) => (
              <motion.div 
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: sIndex * 0.2 }}
              >
                  <h3 className="text-2xl font-bold mb-8 border-l-4 border-primary pl-4">{section.category}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {section.items.map((skill) => (
                          <div key={skill.name} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group">
                              <div className={`text-5xl mb-4 ${skill.color} group-hover:scale-110 transition-transform`}>
                                  <skill.icon />
                              </div>
                              <h4 className="text-xl font-bold mb-1">{skill.name}</h4>
                              <p className="text-sm text-gray-400">{skill.level}</p>
                          </div>
                      ))}
                  </div>
              </motion.div>
          ))}
      </div>
    </div>
  );
};

export default SkillsPage;
