import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Mail } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { personalInfo, stats } from '../data/portfolio';
import { useCountUp } from '../hooks/useCountUp';

/* Inline brand SVG icons (Lucide doesn't ship brand icons) */
const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

function StatCard({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const { count, start } = useCountUp({ end: value, duration: 2000 });
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  if (inView) start();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center p-6 rounded-2xl glass hover:border-accent-blue/30 transition-all duration-300"
    >
      <div
        className="text-3xl sm:text-4xl font-bold gradient-text mb-1"
        style={{ fontFamily: 'var(--font-family-heading)' }}
      >
        {count}
        {suffix}
      </div>
      <div className="text-text-muted text-sm">{label}</div>
    </motion.div>
  );
}

const socialIcons: Record<string, React.ReactNode> = {
  linkedin: <LinkedinIcon />,
  github: <GithubIcon />,
  code: <Code size={20} />,
  mail: <Mail size={20} />,
};

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent-blue text-sm font-semibold tracking-widest uppercase mb-3 block">
            Get To Know Me
          </span>
          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass-strong rounded-2xl p-8 space-y-4">
              <p className="text-text-muted text-lg leading-relaxed">
                {personalInfo.aboutText}
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                {personalInfo.socialLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-text-muted hover:text-accent-blue hover:border-accent-blue/30 transition-all duration-300"
                    aria-label={link.name}
                  >
                    {socialIcons[link.icon]}
                    <span className="text-sm font-medium">{link.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                delay={0.1 + i * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
