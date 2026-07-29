import { motion } from 'framer-motion';
import { Download, ArrowDown, ExternalLink } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';
import { personalInfo } from '../data/portfolio';

export default function Hero() {
  const typedRole = useTypewriter({
    words: personalInfo.roles,
    typeSpeed: 70,
    deleteSpeed: 45,
    delayBetween: 2200,
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob blob-blue w-[500px] h-[500px] absolute -top-20 -left-40 opacity-20" />
        <div className="blob blob-purple w-[400px] h-[400px] absolute top-1/3 -right-20 opacity-15" />
        <div className="blob blob-blue w-[350px] h-[350px] absolute -bottom-10 left-1/3 opacity-10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.5 }}
            className="order-2 lg:order-1"
          >
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-text-muted"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for Opportunities
            </motion.div>

            {/* Name */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] mb-4"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              Hi, I'm{' '}
              <span className="gradient-text block sm:inline">
                {personalInfo.firstName}
              </span>
              <br />
              <span className="text-text-primary">{personalInfo.lastName}</span>
            </h1>

            {/* Typed role */}
            <div className="text-xl sm:text-2xl text-text-muted mb-2 h-9">
              <span className="typing-cursor">{typedRole}</span>
            </div>

            {/* Tagline */}
            <p className="text-text-muted text-lg max-w-lg mb-8 leading-relaxed">
              {personalInfo.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href={personalInfo.resumeUrl}
                download
                className="magnetic-btn magnetic-btn-primary"
              >
                <Download size={18} />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="magnetic-btn magnetic-btn-outline"
              >
                Contact Me
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="magnetic-btn magnetic-btn-outline"
              >
                <ExternalLink size={16} />
                View Projects
              </a>
            </div>
          </motion.div>

          {/* Right: Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Glowing ring */}
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan opacity-50 blur-xl glow-ring" />

              {/* Profile image */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-white/10 glow-ring">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 top-8 glass rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg"
              >
                <span className="gradient-text">400+</span>
                <span className="text-text-muted ml-1.5">LeetCode</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute -left-4 bottom-12 glass rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg"
              >
                <span className="gradient-text">8+</span>
                <span className="text-text-muted ml-1.5">Projects</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-text-dim text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={18} className="text-text-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
