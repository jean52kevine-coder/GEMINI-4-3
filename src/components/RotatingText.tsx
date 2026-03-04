import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface RotatingTextProps {
  words: string[];
  interval?: number;
}

export function RotatingText({ words, interval = 2400 }: RotatingTextProps) {
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <motion.span layout className="inline-grid align-bottom">
      <AnimatePresence>
        <motion.span
          key={currentWord}
          layout
          initial={{ y: "50%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-50%", opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap"
        >
          {words[currentWord]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
