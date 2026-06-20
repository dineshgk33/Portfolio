import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { personalInfo } = portfolioData;

  return (
    <footer className="py-12 border-t border-borderLight dark:border-borderDark bg-surfaceLight/50 dark:bg-bgDark transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Author */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-xl font-bold font-display tracking-wider bg-gradient-to-r from-primaryAccent to-secondaryAccent bg-clip-text text-transparent">
              DGK
            </a>
            <p className="mt-2 text-sm text-textMutedLight dark:text-textMutedDark font-mono">
              Designed & Built by {personalInfo.name} &copy; {currentYear}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
