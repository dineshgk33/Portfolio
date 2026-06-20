import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Section Title component.
 * @param {string} title - The title of the section.
 * @param {string} [subtitle] - Optional subtitle describing the section.
 */
export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-textPrimaryLight dark:text-textPrimaryDark"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        whileInView={{ opacity: 1, width: 80 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="h-[4px] rounded-full bg-gradient-to-r from-primaryAccent to-secondaryAccent mx-auto mt-4"
      />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 text-textMutedLight dark:text-textMutedDark text-sm sm:text-base max-w-xl mx-auto font-sans leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
