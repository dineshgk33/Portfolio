import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const { personalInfo } = portfolioData;

  const contactLinks = [
    {
      icon: <Mail className="text-primaryAccent" size={20} />,
      title: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: <Github className="text-secondaryAccent" size={20} />,
      title: "GitHub",
      value: personalInfo.github.replace('https://', ''),
      href: personalInfo.github
    },
    {
      icon: <Linkedin className="text-primaryAccent" size={20} />,
      title: "LinkedIn",
      value: personalInfo.linkedin.replace('https://', ''),
      href: personalInfo.linkedin
    }
  ];

  return (
    <section id="contact" className="py-24 bg-bgLight dark:bg-bgDark transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle title="Get In Touch" subtitle="Let's connect! I am always open to discussing new projects, creative ideas, or opportunities." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: text + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-2xl font-bold font-display text-textPrimaryLight dark:text-textPrimaryDark">
              Let's build something amazing together
            </h3>
            
            <p className="text-textMutedLight dark:text-textMutedDark leading-relaxed text-base font-sans">
              I am currently seeking opportunities to contribute to innovative development teams, enhance my technical expertise, and create impactful software products. Whether you have a question, a project proposal, or just want to connect, feel free to drop me a message!
            </p>

            <div className="pt-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-btn font-semibold bg-primaryAccent text-white hover:bg-primaryAccent/90 transition-all duration-300 hover:shadow-glowPrimary"
              >
                <Mail size={18} />
                Send Me an Email
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-4"
          >
            {contactLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target={link.title !== "Email" ? "_blank" : undefined}
                rel={link.title !== "Email" ? "noopener noreferrer" : undefined}
                className="block group"
              >
                <div className="p-5 rounded-card bg-cardLight dark:bg-cardDark border border-borderLight dark:border-borderDark hover:border-primaryAccent/40 dark:hover:border-primaryAccent/30 transition-all duration-300 flex items-center justify-between shadow-sm group-hover:shadow-glowPrimary glass-card">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {link.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-textMutedLight dark:text-textMutedDark font-semibold">
                        {link.title}
                      </h4>
                      <p className="text-sm sm:text-base font-semibold text-textPrimaryLight dark:text-textPrimaryDark mt-0.5 group-hover:text-primaryAccent transition-colors duration-250 font-mono">
                        {link.value}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight size={18} className="text-textMutedLight dark:text-textMutedDark group-hover:text-primaryAccent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-250" />
                </div>
              </a>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
