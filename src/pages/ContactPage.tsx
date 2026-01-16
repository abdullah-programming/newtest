import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaInstagram, FaGithub, FaPaperPlane } from 'react-icons/fa';

// EmailJS Configuration
// Replace these with your actual keys from emailjs.com
const EMAILJS_SERVICE_ID = 'service_placeholder';
const EMAILJS_TEMPLATE_ID = 'template_placeholder';
const EMAILJS_PUBLIC_KEY = 'public_key_placeholder';

const ContactPage = () => {
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.current) return;

        setStatus('sending');

        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form.current, EMAILJS_PUBLIC_KEY)
            .then(() => {
                setStatus('success');
                if (form.current) form.current.reset();
            }, (error) => {
                console.log(error.text);
                setStatus('error');
            });
    };

    return (
        <div className="min-h-screen pt-24 px-4 pb-20 container mx-auto">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16 text-center"
            >
                <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
                    Get in <span className="text-primary">Touch</span>
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                    Have a project in mind or just want to say hi? I'd love to hear from you.
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* Contact Info */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-8"
                >
                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <a href="mailto:m.abdullah142@hotmail.com" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                                    <FaEnvelope className="text-xl" />
                                </div>
                                <span className="text-lg">m.abdullah142@hotmail.com</span>
                            </a>
                            <a href="https://github.com/abdullah-programming" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                                    <FaGithub className="text-xl" />
                                </div>
                                <span className="text-lg">abdullah-programming</span>
                            </a>
                            <a href="https://instagram.com/abdullah.programming" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                                    <FaInstagram className="text-xl" />
                                </div>
                                <span className="text-lg">@abdullah.programming</span>
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Form */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <form ref={form} onSubmit={sendEmail} className="space-y-6 bg-white/5 border border-white/10 p-8 rounded-2xl">
                         <div>
                            <label className="block text-sm font-bold mb-2 text-gray-400">Name</label>
                            <input type="text" name="user_name" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="Your Name" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 text-gray-400">Email</label>
                            <input type="email" name="user_email" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="your@email.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 text-gray-400">Message</label>
                            <textarea name="message" rows={5} required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" placeholder="How can I help you?"></textarea>
                        </div>
                        <button 
                            type="submit" 
                            disabled={status === 'sending'}
                            className="w-full bg-primary text-black font-bold py-3.5 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {status === 'sending' ? 'Sending...' : <><FaPaperPlane /> Send Message</>}
                        </button>
                        {status === 'success' && <p className="text-green-400 text-center font-bold">Message sent successfully!</p>}
                        {status === 'error' && <p className="text-red-400 text-center font-bold">Failed to send message.</p>}
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default ContactPage;
