import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import avatarImg from '../../assets/avatar.png';
import { Award, Code2, Cpu, Trophy, CheckCircle2 } from 'lucide-react';

export default function About() {
  const { personalInfo, aboutHighlights } = portfolioData;

  const cardIcons = [
    <Award size={22} className="text-primaryAccent" />, 
    <Cpu size={22} className="text-secondaryAccent" />, 
    <Code2 size={22} className="text-primaryAccent" />
  ];

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <section id="about" className="py-24 bg-bgLight dark:bg-bgDark transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle title="About Me" subtitle="A brief introduction to my background, aspirations, and experiences." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Avatar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-1.5 avatar-glow bg-gradient-to-tr from-primaryAccent to-secondaryAccent">
              <div className="w-full h-full rounded-full overflow-hidden bg-surfaceLight dark:bg-surfaceDark border-4 border-bgLight dark:border-bgDark">
                <img 
                  src={avatarImg} 
                  alt={personalInfo.name} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold font-display text-textPrimaryLight dark:text-textPrimaryDark">
              Full Stack Developer & Information Technology Student
            </h3>
            
            <p className="text-textMutedLight dark:text-textMutedDark text-base sm:text-lg leading-relaxed font-sans">
              {personalInfo.about}
            </p>

            {/* Career Objective card */}
            <div className="p-5 rounded-card bg-surfaceLight/80 dark:bg-surfaceDark/50 border border-borderLight dark:border-borderDark">
              <h4 className="text-xs font-mono uppercase tracking-wider text-primaryAccent font-bold mb-2">
                Career Objective
              </h4>
              <p className="text-sm sm:text-base text-textPrimaryLight dark:text-textPrimaryDark leading-relaxed italic font-sans">
                "{personalInfo.careerObjective}"
              </p>
            </div>
          </motion.div>
        </div>

        {/* Highlights Cards */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {aboutHighlights.map((highlight, index) => (
            <motion.div
              key={index}
              variants={fadeUpVariants}
              className="p-6 rounded-card glass-card hover:-translate-y-2 transition-transform duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-btn bg-primaryAccent/10 dark:bg-primaryAccent/20 flex items-center justify-center mb-6">
                  {cardIcons[index]}
                </div>
                <h4 className="text-lg font-bold font-display text-textPrimaryLight dark:text-textPrimaryDark mb-2">
                  {highlight.title}
                </h4>
                <p className="text-sm text-textMutedLight dark:text-textMutedDark leading-relaxed font-sans">
                  {highlight.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Key Achievements */}
        {portfolioData.achievements && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-20 p-8 rounded-card glass-card"
          >
            <h3 className="text-2xl font-bold font-display text-textPrimaryLight dark:text-textPrimaryDark mb-6 flex items-center gap-3">
              <span className="p-2 rounded-btn bg-primaryAccent/10 text-primaryAccent">
                <Trophy size={20} />
              </span>
              Key Achievements
            </h3>
            <ul className="space-y-4">
              {portfolioData.achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="p-1 rounded-full bg-secondaryAccent/10 text-secondaryAccent mt-1 flex-shrink-0">
                    <CheckCircle2 size={16} />
                  </span>
                  <p className="text-sm sm:text-base text-textMutedLight dark:text-textMutedDark leading-relaxed font-sans">
                    {achievement}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

      </div>
    </section>
  );
}
