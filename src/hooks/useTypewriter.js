import { useState, useEffect } from 'react';

/**
 * Custom typewriter hook to cycle through multiple strings.
 * @param {string[]} words - Array of words/phrases to cycle through.
 * @param {number} typingSpeed - Delay in ms between typing characters.
 * @param {number} deletingSpeed - Delay in ms between deleting characters.
 * @param {number} pauseDuration - Delay in ms before starting to delete a completed word.
 * @returns {string} - The current typed text.
 */
export default function useTypewriter(words, typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000) {
  const [currentText, setCurrentText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    let timer;
    const currentFullWord = words[wordIndex];

    if (isDeleting) {
      // Removing characters
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.substring(0, prev.length - 1));
      }, deletingSpeed);
    } else {
      // Adding characters
      timer = setTimeout(() => {
        setCurrentText((prev) => currentFullWord.substring(0, prev.length + 1));
      }, typingSpeed);
    }

    // Finished typing the current word
    if (!isDeleting && currentText === currentFullWord) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    }

    // Finished deleting the current word
    if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return currentText;
}
