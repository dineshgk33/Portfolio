import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import useTypewriter from '../../hooks/useTypewriter';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

export default function Hero() {
  const { personalInfo } = portfolioData;
  const typedRole = useTypewriter(personalInfo.typewriterRoles);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 mesh-grid"
    >
      {/* Radial fade to blur out the grid edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bgLight/30 dark:via-bgDark/60 to-bgLight dark:to-bgDark pointer-events-none z-0" />

      {/* Floating Glowing Orbs */}
      <div className="absolute top-1/4 left-[5%] w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full bg-primaryAccent/10 dark:bg-primaryAccent/15 blur-[60px] sm:blur-[100px] animate-float-orb-1 pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-[5%] w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] rounded-full bg-secondaryAccent/10 dark:bg-secondaryAccent/15 blur-[60px] sm:blur-[100px] animate-float-orb-2 pointer-events-none z-0" />

      {/* Main Content Container */}
      <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Greeting */}
          <motion.p 
            variants={itemVariants} 
            className="text-primaryAccent font-mono text-sm tracking-widest uppercase font-semibold"
          >
            Hi, I'm
          </motion.p>

          {/* Name */}
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tight text-textPrimaryLight dark:text-textPrimaryDark"
          >
            {personalInfo.name} 👋
          </motion.h1>

          {/* Typewriter text */}
          <motion.div 
            variants={itemVariants}
            className="h-16 flex items-center justify-center"
          >
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-display tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent min-h-[1.2em]">
              {typedRole}
              <span className="inline-block w-1 h-[0.8em] bg-secondaryAccent ml-1 animate-pulse" />
            </h2>
          </motion.div>

          {/* Tagline / Subtext */}
          <motion.p 
            variants={itemVariants} 
            className="max-w-2xl mx-auto text-base sm:text-lg text-textMutedLight dark:text-textMutedDark leading-relaxed font-sans"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 rounded-btn font-semibold bg-primaryAccent text-white hover:bg-primaryAccent/90 transition-all duration-300 hover:shadow-glowPrimary text-center"
            >
              View My Work
            </a>
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-btn font-semibold border-2 border-borderLight dark:border-borderDark hover:border-primaryAccent hover:dark:border-primaryAccent hover:bg-primaryAccent/5 transition-all duration-300 text-center text-textPrimaryLight dark:text-textPrimaryDark"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Social Row */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center space-x-6 pt-8"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity duration-200 z-10 pointer-events-none">
        <span className="text-xs font-mono mb-2 uppercase tracking-widest text-textMutedLight dark:text-textMutedDark">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-primaryAccent" />
        </motion.div>
      </div>
    </section>
  );
}
