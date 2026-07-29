import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Briefcase, Award, X } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { timeline } from '../data/portfolio';

const iconMap: Record<string, React.ReactNode> = {
  education: <GraduationCap size={22} />,
  work: <Briefcase size={22} />,
  certificate: <Award size={22} />,
};

export default function Experience() {
  const [certImage, setCertImage] = useState<{ src: string; title: string } | null>(null);

  return (
    <SectionWrapper id="experience">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent-purple text-sm font-semibold tracking-widest uppercase mb-3 block">
            My Journey
          </span>
          <h2 className="section-heading">
            Education & <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line md:-translate-x-1/2" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative flex items-start gap-6 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline node */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-white shadow-lg shadow-accent-blue/30"
                >
                  {iconMap[item.icon]}
                </motion.div>
              </div>

              {/* Content card */}
              <div className={`ml-16 md:ml-0 md:w-[calc(50%-3rem)] ${i % 2 === 0 ? '' : 'md:mr-auto'} ${i % 2 === 0 ? 'md:ml-auto md:pl-0' : ''}`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass-strong rounded-2xl p-6 hover:border-accent-blue/30 transition-all duration-300 cursor-default"
                >
                  {/* Date badge */}
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-semibold mb-3">
                    {item.date}
                  </span>

                  {/* Type badge */}
                  <span className={`ml-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                    item.type === 'education'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : item.type === 'experience'
                        ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                        : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                  }`}>
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </span>

                  <h3
                    className="text-lg font-bold text-text-primary mt-3"
                    style={{ fontFamily: 'var(--font-family-heading)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-accent-blue text-sm font-medium mt-1">
                    {item.subtitle}
                  </p>
                  <p className="text-text-dim text-xs mt-1">{item.location}</p>
                  <p className="text-text-muted text-sm mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Certificate view button */}
                  {item.certificateImage && (
                    <button
                      onClick={() => setCertImage({ src: item.certificateImage!, title: item.title })}
                      className="mt-4 inline-flex items-center gap-2 text-accent-blue text-sm font-medium hover:text-accent-purple transition-colors cursor-pointer"
                    >
                      <Award size={14} />
                      View Certificate
                    </button>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {certImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            onClick={() => setCertImage(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            {/* Dialog */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full glass-strong rounded-2xl p-6 shadow-2xl"
            >
              <button
                onClick={() => setCertImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-text-muted hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
              <h3
                className="text-xl font-bold text-text-primary mb-4 pr-12"
                style={{ fontFamily: 'var(--font-family-heading)' }}
              >
                {certImage.title}
              </h3>
              <div className="rounded-xl overflow-hidden border border-white/10">
                <img
                  src={certImage.src}
                  alt={certImage.title}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
