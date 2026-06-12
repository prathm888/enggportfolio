import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export interface Segment {
  text: string;
  className?: string;
}

interface Props {
  segments: Segment[];
  containerClassName?: string;
}

export function WordsPullUpMultiStyle({ segments, containerClassName = '' }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  let globalIndex = 0;

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${containerClassName}`}>
      {segments.map((seg, sIdx) =>
        seg.text
          .split(' ')
          .filter(Boolean)
          .map((word, wIdx) => {
            const idx = globalIndex++;
            return (
              <span
                key={`${sIdx}-${wIdx}`}
                className="overflow-hidden inline-flex"
                style={{ paddingRight: '0.25em' }}
              >
                <motion.span
                  className={seg.className}
                  initial={{ y: 20, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            );
          })
      )}
    </div>
  );
}
