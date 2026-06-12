import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface AnimatedLetterProps {
  text: string;
  className?: string;
}

export function AnimatedLetter({ text, className = '' }: AnimatedLetterProps) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = text.split('');
  
  return (
    <p ref={containerRef} className={className}>
      {chars.map((char, i) => (
        <Letter 
          key={i} 
          char={char} 
          index={i} 
          total={chars.length} 
          scrollYProgress={scrollYProgress} 
        />
      ))}
    </p>
  );
}

function Letter({ char, index, total, scrollYProgress }: { char: string, index: number, total: number, scrollYProgress: MotionValue<number> }) {
  const charProgress = index / total;
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, charProgress - 0.1), Math.min(1, charProgress + 0.05)],
    [0.2, 1]
  );

  return (
    <motion.span style={{ opacity }}>
      {char}
    </motion.span>
  );
}
