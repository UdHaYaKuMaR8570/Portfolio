import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-bg-primary"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Background gradient blobs */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="blob blob-blue w-[300px] h-[300px] absolute top-1/4 left-1/4 opacity-20" />
            <div className="blob blob-purple w-[250px] h-[250px] absolute bottom-1/3 right-1/4 opacity-20" />
          </div>

          <div className="relative flex flex-col items-center gap-8">
            {/* Name logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <h1
                className="text-4xl md:text-5xl font-bold tracking-tight"
                style={{ fontFamily: 'var(--font-family-heading)' }}
              >
                <span className="gradient-text">UK</span>
              </h1>
            </motion.div>

            {/* Loading bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="w-48 h-1 rounded-full overflow-hidden bg-bg-secondary"
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, var(--color-accent-blue), var(--color-accent-purple))',
                }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.8, delay: 0.6, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Loading text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.8 }}
              className="text-text-muted text-sm tracking-widest uppercase"
            >
              Loading Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
