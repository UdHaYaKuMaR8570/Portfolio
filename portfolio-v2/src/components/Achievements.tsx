import { motion } from 'framer-motion';
import { Code, Trophy, FileText, ExternalLink } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { achievements } from '../data/portfolio';

const GithubIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const iconMap: Record<string, React.ReactNode> = {
  code: <Code size={28} />,
  trophy: <Trophy size={28} />,
  'file-text': <FileText size={28} />,
  github: <GithubIcon />,
};

const typeColors: Record<string, { bg: string; border: string; icon: string }> = {
  leetcode: {
    bg: 'from-amber-500/10 to-orange-500/5',
    border: 'border-amber-500/20 hover:border-amber-500/40',
    icon: 'text-amber-400',
  },
  award: {
    bg: 'from-yellow-500/10 to-amber-500/5',
    border: 'border-yellow-500/20 hover:border-yellow-500/40',
    icon: 'text-yellow-400',
  },
  paper: {
    bg: 'from-blue-500/10 to-cyan-500/5',
    border: 'border-blue-500/20 hover:border-blue-500/40',
    icon: 'text-blue-400',
  },
  github: {
    bg: 'from-purple-500/10 to-violet-500/5',
    border: 'border-purple-500/20 hover:border-purple-500/40',
    icon: 'text-purple-400',
  },
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent-blue text-sm font-semibold tracking-widest uppercase mb-3 block">
            Recognition
          </span>
          <h2 className="section-heading">
            My <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Milestones, awards, and contributions that define my journey
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => {
            const colors = typeColors[item.type] || typeColors.paper;
            const Wrapper = item.link ? 'a' : 'div';
            const wrapperProps = item.link
              ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <Wrapper
                  {...wrapperProps}
                  className={`block h-full rounded-2xl p-6 border bg-gradient-to-br ${colors.bg} ${colors.border} transition-all duration-300 group`}
                >
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${colors.icon} bg-white/5 group-hover:scale-110 transition-transform duration-300`}>
                    {iconMap[item.icon]}
                  </div>

                  {/* Stat */}
                  {item.stat && (
                    <div
                      className="text-3xl font-bold gradient-text mb-2"
                      style={{ fontFamily: 'var(--font-family-heading)' }}
                    >
                      {item.stat}
                    </div>
                  )}

                  {/* Title */}
                  <h3
                    className="text-lg font-bold text-text-primary mb-2"
                    style={{ fontFamily: 'var(--font-family-heading)' }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-muted text-sm leading-relaxed mb-3">
                    {item.description}
                  </p>

                  {/* Link indicator */}
                  {item.link && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-blue group-hover:text-accent-purple transition-colors">
                      Visit Profile <ExternalLink size={12} />
                    </span>
                  )}
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
