import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaAward } from 'react-icons/fa';
import { Modal } from '../components/Modal';

const certifications = [
  {
    title: "Python Professional Certificate",
    issuer: "Coursera / Google",
    date: "2023",
    description: "Advanced concepts of Python programming, including automation and data structures.",
    details: "This professional certificate from Google covers Python scripting, interacting with the OS, Git/GitHub, and automation techniques.",
    image: "from-yellow-900 to-black",
    link: "#"
  },
  {
    title: "Full-Stack Web Development",
    issuer: "Udemy",
    date: "2024",
    description: "Comprehensive bootcamp covering React, Node.js, and modern CSS frameworks.",
    details: "A complete guide to modern web development including React 18, TypeScript, Tailwind CSS, and Node.js backend integration.",
    image: "from-blue-900 to-black",
    link: "#"
  },
  {
    title: "Digital Marketing Specialist",
    issuer: "Google Garage",
    date: "2022",
    description: "Fundamentals of digital marketing, SEO, and e-commerce strategies.",
    details: "Mastering the basics of digital marketing, including SEO, SEM, social media marketing, and email marketing.",
    image: "from-green-900 to-black",
    link: "#"
  }
];

const CertificationsPage = () => {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 container mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Certifications & <span className="text-primary">Achievements</span>
        </h1>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-6">
          {certifications.map((cert, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl hover:border-primary/50 transition-colors flex flex-col md:flex-row gap-6 items-start md:items-center"
              >
                  <div className="p-4 bg-primary/10 rounded-xl text-primary text-3xl shrink-0">
                      <FaAward />
                  </div>
                  <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">{cert.title}</h3>
                      <p className="text-gray-400 mb-2">{cert.issuer} • {cert.date}</p>
                      <p className="text-gray-300 text-sm leading-relaxed">{cert.description}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedCert(cert)}
                    className="px-6 py-2 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all text-sm font-bold shrink-0"
                  >
                      View Certificate
                  </button>
              </motion.div>
          ))}
      </div>

      <Modal isOpen={!!selectedCert} onClose={() => setSelectedCert(null)} title="Certificate Details">
          {selectedCert && (
              <div className="space-y-6">
                  <div className={`w-full h-48 bg-gradient-to-br ${selectedCert.image} rounded-xl flex items-center justify-center`}>
                        <FaAward className="text-6xl text-white/20" />
                  </div>
                  <div>
                      <h3 className="text-2xl font-bold text-primary mb-2">{selectedCert.title}</h3>
                      <p className="text-gray-400 mb-4">{selectedCert.issuer} | {selectedCert.date}</p>
                      <p className="text-gray-300 leading-relaxed text-lg">{selectedCert.details}</p>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                      <a href={selectedCert.link} className="inline-block px-6 py-3 bg-primary text-black font-bold rounded-lg hover:bg-white transition-colors">
                          Verify Credential
                      </a>
                  </div>
              </div>
          )}
      </Modal>
    </div>
  );
};

export default CertificationsPage;
