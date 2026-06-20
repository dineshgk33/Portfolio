import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import useScrollSpy from '../../hooks/useScrollSpy';
import { portfolioData } from '../../data/portfolioData';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  
  const sectionIds = portfolioData.navLinks.map(link => link.href.replace('#', ''));
  const activeSection = useScrollSpy(sectionIds);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 glass-nav">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="text-2xl font-bold font-display tracking-wider bg-gradient-to-r from-primaryAccent to-secondaryAccent bg-clip-text text-transparent">
              DGK
            </a>
          </div>

          {/* Desktop Nav links */}
          <div className="hidden md:flex items-center space-x-8">
            {portfolioData.navLinks.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors duration-200 hover:text-primaryAccent ${
                    isActive 
                      ? 'text-primaryAccent font-semibold' 
                      : 'text-textMutedLight dark:text-textMutedDark'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-[-6px] left-0 w-full h-[2px] rounded-full bg-gradient-to-r from-primaryAccent to-secondaryAccent" />
                  )}
                </a>
              );
            })}

            {/* Dark/Light mode toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile menu button & Theme toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={toggleMenu}
              className="p-2.5 rounded-btn bg-surfaceLight dark:bg-surfaceDark border border-borderLight dark:border-borderDark hover:text-primaryAccent transition-all duration-200 text-textPrimaryLight dark:text-textPrimaryDark"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-6 space-y-2 border-t border-borderLight dark:border-borderDark bg-bgLight/95 dark:bg-bgDark/95 backdrop-blur-lg">
          {portfolioData.navLinks.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-btn text-base font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-primaryAccent/10 text-primaryAccent font-semibold'
                    : 'text-textMutedLight dark:text-textMutedDark hover:bg-surfaceLight hover:dark:bg-surfaceDark'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
}
