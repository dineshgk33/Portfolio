import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import { Calendar, Briefcase, Award, GraduationCap } from 'lucide-react';

export default function Experience() {
  const { experience } = portfolioData;

  const getIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'internship':
        return <Briefcase size={16} className="text-primaryAccent" />;
      case 'workshop':
        return <Award size={16} className="text-secondaryAccent" />;
      case 'education':
        return <GraduationCap size={16} className="text-primaryAccent" />;
      default:
        return <Briefcase size={16} className="text-primaryAccent" />;
    }
  };

  const getBadgeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'internship':
        return 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/30';
      case 'workshop':
        return 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/20 border-cyan-200 dark:border-cyan-900/30';
      case 'education':
        return 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-900/30';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800/30';
    }
  };

  return (
    <section id="experience" className="py-24 bg-surfaceLight/30 dark:bg-bgDark transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle title="Experience & Education" subtitle="A visual timeline of my academic path and professional training." />

        {/* Timeline Container */}
        <div className="relative border-l-2 border-borderLight dark:border-borderDark ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
          
          {experience.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full border-2 border-primaryAccent bg-bgLight dark:bg-bgDark flex items-center justify-center z-10 transition-all duration-300 group-hover:bg-primaryAccent group-hover:border-primaryAccent shadow-md">
                <span className="w-2.5 h-2.5 rounded-full bg-primaryAccent group-hover:bg-white transition-all duration-300" />
              </div>

              {/* Glowing Pulse effect around active dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-primaryAccent/30 blur-[4px] animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Timeline Content Card */}
              <div className="p-6 rounded-card bg-cardLight dark:bg-cardDark border border-borderLight dark:border-borderDark hover:border-primaryAccent/30 dark:hover:border-primaryAccent/20 transition-all duration-300 shadow-sm hover:shadow-md glass-card">
                
                {/* Meta details Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  {/* Calendar / Date */}
                  <div className="flex items-center text-xs font-mono text-textMutedLight dark:text-textMutedDark font-medium">
                    <Calendar size={14} className="mr-1.5 text-primaryAccent" />
                    {item.period}
                  </div>
                  
                  {/* Type Badge */}
                  <span className={`px-2.5 py-0.5 rounded-full border text-[10px] sm:text-xs font-mono font-semibold tracking-wide ${getBadgeColor(item.type)}`}>
                    {item.type}
                  </span>
                </div>

                {/* Role Title */}
                <h3 className="text-xl font-bold font-display text-textPrimaryLight dark:text-textPrimaryDark mb-1">
                  {item.role}
                </h3>

                {/* Organization / Company */}
                <h4 className="text-sm font-semibold text-primaryAccent mb-4 flex flex-wrap items-center gap-1.5">
                  <span className="flex items-center gap-1.5 mr-1">
                    {getIcon(item.type)}
                    {item.organization}
                  </span>
                  {item.location && (
                    <span className="text-xs text-textMutedLight dark:text-textMutedDark font-normal">
                      • {item.location}
                    </span>
                  )}
                </h4>

                {/* Description */}
                <p className="text-textMutedLight dark:text-textMutedDark text-sm leading-relaxed font-sans">
                  {item.details}
                </p>

              </div>
            </motion.div>
          ))}
          
        </div>
        
      </div>
    </section>
  );
}
