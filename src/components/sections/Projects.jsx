import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import { Github, ExternalLink } from 'lucide-react';

export default function Projects() {
  const { projects } = portfolioData;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="projects" className="py-24 bg-bgLight dark:bg-bgDark transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle title="Projects" subtitle="A curation of featured systems I have built, showcasing full-stack capabilities and AI solutions." />

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="p-6 rounded-card bg-cardLight dark:bg-cardDark border border-borderLight dark:border-borderDark transition-all duration-300 flex flex-col justify-between project-card-glow group"
            >
              <div>
                {/* Tech stack badge list */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.slice(0, 3).map((tag, tagIdx) => (
                    <span 
                      key={tagIdx}
                      className="text-[10px] sm:text-xs font-mono font-medium text-primaryAccent bg-primaryAccent/10 px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-[10px] sm:text-xs font-mono font-medium text-textMutedLight dark:text-textMutedDark bg-surfaceLight dark:bg-surfaceDark px-2 py-0.5 rounded-full">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-display text-textPrimaryLight dark:text-textPrimaryDark mb-3 group-hover:text-primaryAccent transition-colors duration-200">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-textMutedLight dark:text-textMutedDark text-sm leading-relaxed mb-6 font-sans">
                  {project.description}
                </p>
              </div>

              {/* Links Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-borderLight dark:border-borderDark">
                <span className="text-[10px] font-mono text-textMutedLight dark:text-textMutedDark hidden sm:inline-block">
                  {project.tags.join(' • ')}
                </span>
                
                <div className="flex items-center space-x-3 ml-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
                    aria-label="View Github Code"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={project.demoUrl}
                    className="p-2 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
                    aria-label="View Live Demo"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
