import { useState, useEffect } from 'react';

/**
 * Custom hook to track the active section in view.
 * @param {string[]} ids - The DOM element IDs of the sections to track.
 * @param {object} options - Options for the IntersectionObserver.
 * @returns {string} - The ID of the currently active section.
 */
export default function useScrollSpy(ids, options = {}) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const resolvedOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // triggers when the section occupies the central viewport area
      threshold: 0,
      ...options
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }, resolvedOptions);

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [ids, options.rootMargin, options.threshold]);

  return activeId;
}
