import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Monitor, Server, Database, Cloud, Brain,
  FileCode, Palette, Braces, Atom, FileType,
  Coffee, Leaf, Hexagon, Route, Terminal,
  GitBranch, Container, Flame,
  Workflow, ScanEye,
} from 'lucide-react';

const GithubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);
import SectionWrapper from './SectionWrapper';
import { skillCategories } from '../data/portfolio';

const categoryIcons: Record<string, React.ReactNode> = {
  monitor: <Monitor size={18} />,
  server: <Server size={18} />,
  database: <Database size={18} />,
  cloud: <Cloud size={18} />,
  brain: <Brain size={18} />,
};

const skillIcons: Record<string, React.ReactNode> = {
  'file-code': <FileCode size={22} />,
  palette: <Palette size={22} />,
  braces: <Braces size={22} />,
  atom: <Atom size={22} />,
  'file-type': <FileType size={22} />,
  coffee: <Coffee size={22} />,
  leaf: <Leaf size={22} />,
  hexagon: <Hexagon size={22} />,
  route: <Route size={22} />,
  terminal: <Terminal size={22} />,
  database: <Database size={22} />,
  'git-branch': <GitBranch size={22} />,
  github: <GithubIcon />,
  container: <Container size={22} />,
  flame: <Flame size={22} />,
  workflow: <Workflow size={22} />,
  'scan-eye': <ScanEye size={22} />,
  brain: <Brain size={22} />,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <SectionWrapper id="skills">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent-purple text-sm font-semibold tracking-widest uppercase mb-3 block">
            Technical Skills
          </span>
          <h2 className="section-heading">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((cat, i) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setActiveCategory(i)}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === i
                  ? 'text-white'
                  : 'text-text-muted hover:text-text-primary glass'
              }`}
            >
              {activeCategory === i && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {categoryIcons[cat.icon]}
                {cat.name}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {skillCategories[activeCategory].skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
                className="group relative glass rounded-2xl p-6 flex flex-col items-center gap-4 hover:border-accent-blue/30 transition-all duration-300 cursor-default"
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at center, ${skill.color}10 0%, transparent 70%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${skill.color}15`,
                    color: skill.color,
                  }}
                >
                  {skillIcons[skill.icon] || <Braces size={22} />}
                </div>

                {/* Name */}
                <span className="relative z-10 text-sm font-medium text-text-primary">
                  {skill.name}
                </span>

                {/* Progress bar */}
                <div className="relative z-10 w-full h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                    }}
                  />
                </div>

                {/* Level label */}
                <span className="relative z-10 text-xs text-text-dim">{skill.level}%</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
