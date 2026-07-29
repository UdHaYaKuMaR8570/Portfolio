import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Code, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { personalInfo } from '../data/portfolio';

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      const formData = new FormData(e.currentTarget);
      const response = await fetch(
        `https://formsubmit.co/ajax/${personalInfo.email}`,
        {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        }
      );

      if (!response.ok) throw new Error('Submit failed');

      setFormStatus('success');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setFormStatus('idle'), 4000);
    } catch {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 4000);
    }
  };

  const contactLinks = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: <MapPin size={20} />,
      label: 'Location',
      value: personalInfo.location,
      href: undefined,
    },
    {
      icon: <LinkedinIcon />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/-udhayakumar-p',
      href: 'https://www.linkedin.com/in/-udhayakumar-p',
    },
    {
      icon: <GithubIcon />,
      label: 'GitHub',
      value: 'github.com/UdHaYaKuMaR8570',
      href: 'https://github.com/UdHaYaKuMaR8570',
    },
    {
      icon: <Code size={20} />,
      label: 'LeetCode',
      value: 'leetcode.com/u/Udhay8570',
      href: 'https://leetcode.com/u/Udhay8570/',
    },
  ];

  return (
    <SectionWrapper id="contact">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent-blue text-sm font-semibold tracking-widest uppercase mb-3 block">
            Get In Touch
          </span>
          <h2 className="section-heading">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Have an idea, opportunity, or just want to say hi? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactLinks.map((item, i) => {
              const Comp = item.href ? 'a' : 'div';
              const compProps = item.href
                ? { href: item.href, target: '_blank' as const, rel: 'noopener noreferrer' }
                : {};

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Comp
                    {...compProps}
                    className="flex items-center gap-4 p-4 rounded-xl glass hover:border-accent-blue/30 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blue group-hover:bg-accent-blue/20 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-text-dim text-xs font-medium uppercase tracking-wider">
                        {item.label}
                      </p>
                      <p className="text-text-primary text-sm font-medium">
                        {item.value}
                      </p>
                    </div>
                  </Comp>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <input type="hidden" name="_subject" value="New message from portfolio" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input
                type="text"
                name="_honey"
                className="absolute left-[-9999px] opacity-0 pointer-events-none"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-text-muted text-sm font-medium mb-1.5 block">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-bg-primary/50 border border-white/10 text-text-primary text-sm placeholder:text-text-dim focus:border-accent-blue/50 focus:bg-bg-primary/80 transition-all duration-300 outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-text-muted text-sm font-medium mb-1.5 block">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-bg-primary/50 border border-white/10 text-text-primary text-sm placeholder:text-text-dim focus:border-accent-blue/50 focus:bg-bg-primary/80 transition-all duration-300 outline-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="text-text-muted text-sm font-medium mb-1.5 block">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-bg-primary/50 border border-white/10 text-text-primary text-sm placeholder:text-text-dim focus:border-accent-blue/50 focus:bg-bg-primary/80 transition-all duration-300 outline-none"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-text-muted text-sm font-medium mb-1.5 block">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-bg-primary/50 border border-white/10 text-text-primary text-sm placeholder:text-text-dim focus:border-accent-blue/50 focus:bg-bg-primary/80 transition-all duration-300 outline-none resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="magnetic-btn magnetic-btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {formStatus === 'sending' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : formStatus === 'success' ? (
                  <>
                    <CheckCircle size={18} />
                    Sent Successfully!
                  </>
                ) : formStatus === 'error' ? (
                  <>
                    <AlertCircle size={18} />
                    Failed. Try Again
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
