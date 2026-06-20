import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';

export default function Skills() {
  const { skills } = portfolioData;

  const categoryAccents = [
    { // Frontend
      badge: "text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/30 bg-indigo-50/50 dark:bg-indigo-950/20",
      accent: "from-indigo-500 to-blue-500"
    },
    { // Backend
      badge: "text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/30 bg-purple-50/50 dark:bg-purple-950/20",
      accent: "from-purple-500 to-indigo-500"
    },
    { // Database
      badge: "text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-950/20",
      accent: "from-emerald-500 to-teal-500"
    },
    { // Languages
      badge: "text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/30 bg-amber-50/50 dark:bg-amber-950/20",
      accent: "from-amber-500 to-orange-500"
    },
    { // AI & ML
      badge: "text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-900/30 bg-cyan-50/50 dark:bg-cyan-950/20",
      accent: "from-cyan-500 to-blue-500"
    },
    { // Tools
      badge: "text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-900/30 bg-pink-50/50 dark:bg-pink-950/20",
      accent: "from-pink-500 to-rose-500"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="py-24 bg-surfaceLight/30 dark:bg-bgDark transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle title="Technical Skills" subtitle="My technology stack grouped by core specialties and toolsets." />

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skills.map((skillGroup, groupIdx) => {
            const colors = categoryAccents[groupIdx % categoryAccents.length];
            return (
              <motion.div
                key={skillGroup.category}
                variants={itemVariants}
                className="p-6 rounded-card glass-card hover:border-primaryAccent/30 dark:hover:border-primaryAccent/20 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Visual Top Decorative Gradient bar */}
                <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${colors.accent}`} />

                <h3 className="text-xl font-bold font-display text-textPrimaryLight dark:text-textPrimaryDark mb-6 flex items-center justify-between">
                  {skillGroup.category}
                  <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${colors.accent}`} />
                </h3>

                {/* Badges container */}
                <div className="flex flex-wrap gap-2.5">
                  {skillGroup.items.map((skill, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1.5 rounded-full border text-xs sm:text-sm font-mono font-medium tracking-wide transition-all duration-300 hover:scale-105 ${colors.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
      </div>
    </section>
  );
}
