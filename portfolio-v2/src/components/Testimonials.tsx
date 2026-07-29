import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, User } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { testimonials } from '../data/portfolio';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () =>
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () =>
    setCurrent((p) => (p + 1) % testimonials.length);

  return (
    <SectionWrapper id="testimonials">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent-purple text-sm font-semibold tracking-widest uppercase mb-3 block">
            What Others Say
          </span>
          <h2 className="section-heading">
            <span className="gradient-text">Testimonials</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="glass-strong rounded-2xl p-8 sm:p-12 text-center relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 left-6 text-accent-blue/20">
                <Quote size={48} />
              </div>

              {/* Avatar */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center mx-auto mb-6">
                {testimonials[current].avatar ? (
                  <img
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User size={28} className="text-white" />
                )}
              </div>

              {/* Quote text */}
              <p className="text-text-muted text-lg sm:text-xl leading-relaxed italic mb-6 max-w-2xl mx-auto">
                "{testimonials[current].quote}"
              </p>

              {/* Name & Role */}
              <h4
                className="text-text-primary font-bold text-lg"
                style={{ fontFamily: 'var(--font-family-heading)' }}
              >
                {testimonials[current].name}
              </h4>
              <p className="text-accent-blue text-sm font-medium">
                {testimonials[current].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-text-muted hover:text-white hover:border-accent-blue/30 transition-all cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === current
                      ? 'w-8 bg-gradient-to-r from-accent-blue to-accent-purple'
                      : 'w-2 bg-text-dim hover:bg-text-muted'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-text-muted hover:text-white hover:border-accent-blue/30 transition-all cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
