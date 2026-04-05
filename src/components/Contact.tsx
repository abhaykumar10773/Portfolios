import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import { useState, FormEvent, ChangeEvent } from 'react';
import { SectionWrapper } from './SectionWrapper';
import emailjs from 'emailjs-com' ;

export const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.sendForm(
    'service_zk4c96l', //service id
    'template_2d150w9', //template id 
    e.target,
    'oD6YQe4tpk7P4x4id' //  key 
  )
  .then((result) => {
      console.log(result.text);
      alert("Message Sent Successfully!");
  }, (error) => {
      console.log(error.text);
      alert("Failed to send message");
  });

  
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'abhay885355@gmail.com',
      href: 'mailto:abhay885355@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8853556700',
      href: 'tel:+918853556700',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Noida, Uttar Pradesh, India',
      href: '#',
    },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Abhaykumar10773', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/abhay-kumar10773/', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://x.com/AbhayKu98614901', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com/cool_boy_abhi786/', label: 'Instagram' },
  ];

  return (
    <SectionWrapper id="contact" className="bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-500 font-bold tracking-[0.2em] uppercase mb-6 text-sm"
          >
            Get In Touch
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter"
          >
            Let's Build <span className="text-slate-400">Something Great</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-3xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter">Contact Information</h4>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed font-light">
                Feel free to reach out for collaborations, opportunities, or just a friendly chat. 
                I'm always open to discussing new projects and ideas.
              </p>

              <div className="space-y-8 mb-12">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.href}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-blue-600/10 text-blue-500 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <info.icon size={28} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">{info.label}</p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Follow Me</h4>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-14 h-14 rounded-2xl glass dark:glass-dark flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-all border border-white/5"
                    >
                      <social.icon size={24} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass dark:glass-dark p-12 md:p-16 rounded-[3rem] border border-white/5 shadow-2xl"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="w-full px-8 py-5 bg-slate-100 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-[1.5rem] outline-none transition-all text-slate-900 dark:text-white font-medium"
                      value={formState.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-8 py-5 bg-slate-100 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-[1.5rem] outline-none transition-all text-slate-900 dark:text-white font-medium"
                      value={formState.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Project Inquiry"
                    className="w-full px-8 py-5 bg-slate-100 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-[1.5rem] outline-none transition-all text-slate-900 dark:text-white font-medium"
                    value={formState.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-8 py-5 bg-slate-100 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-[1.5rem] outline-none transition-all text-slate-900 dark:text-white font-medium resize-none"
                    value={formState.message}
                    onChange={handleChange}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-6 rounded-[1.5rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl transition-all ${
                    isSuccess 
                      ? 'bg-green-500 text-white' 
                      : 'bg-blue-600 text-white shadow-blue-500/20'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : isSuccess ? (
                    'Message Sent!'
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={20} />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
