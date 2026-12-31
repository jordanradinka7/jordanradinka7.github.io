import { useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useSpring, useReducedMotion, AnimatePresence } from 'framer-motion';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { CaseStudyVisual } from './CaseStudyVisual';
import { NeonTagPill } from './MotionPrimitives';

interface WorkSectionProps {
  onSelectProject: (project: CaseStudy) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [hoveredCard, setHoveredCard] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.5 });

  const handleCardMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const nextX = e.clientX - 40;
    const nextY = e.clientY - 15;
    cursorX.jump(nextX);
    cursorY.jump(nextY);
    smoothX.jump(nextX);
    smoothY.jump(nextY);
    setHoveredCard(true);
  };

  const handleCardMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    cursorX.set(e.clientX - 40);
    cursorY.set(e.clientY - 15);
  };

  return (
    <section id="work" className="w-full bg-[#000000] text-[#FFFFFF]">
      {/* Framer-style floating VIEW cursor pill rendered in document.body portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {hoveredCard && !prefersReducedMotion && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                style={{ x: smoothX, y: smoothY }}
                className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:flex h-[30px] w-[80px] items-center justify-center rounded-[3px] bg-[#FFFFFF] text-[#000000] text-[12px] font-semibold uppercase tracking-wider shadow-sm"
                aria-hidden="true"
              >
                VIEW
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-24 sm:pt-32 lg:pt-[160px] flex flex-col gap-16 lg:gap-[109px]">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <motion.h2
            initial={{ opacity: 0.001, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9 }}
            className="max-w-[550px] text-[3.125rem] sm:text-[4.375rem] lg:text-[5.625rem] font-bold uppercase leading-[0.96] tracking-[-0.045em] text-[#FFFFFF]"
          >
            MY
            <br />
            PORTFOLIO
          </motion.h2>

          <motion.div
            initial={{ opacity: 0.001, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: 0.1 }}
            className="max-w-[500px] pt-2 flex flex-col lg:items-end gap-5"
          >
            <NeonTagPill label="explore" />
            <p className="font-body text-[20px] sm:text-[24px] leading-[30px] sm:leading-[32px] tracking-[0.2px] text-[#FFFFFF]/85 lg:text-right">
              Selected case studies across multi-platform ride-hailing apps, healthcare PWAs, e-commerce, and responsive web platforms. Click any card to inspect the full UX breakdown.
            </p>
          </motion.div>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-[60px] gap-y-12 lg:gap-y-[56px]">
          {CASE_STUDIES.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0.001, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: (idx % 2) * 0.08 }}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                onMouseEnter={handleCardMouseEnter}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={() => setHoveredCard(false)}
                className="group w-full text-left flex flex-col gap-6 sm:gap-9 lg:cursor-none"
              >
                <div className="w-full aspect-[1.2/1] overflow-hidden rounded-[4px] border border-[#FFFFFF]/15 bg-[#0A0A0A]">
                  {project.heroImage ? (
                    <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                      <img
                        src={project.heroImage}
                        alt={project.heroImageAlt ?? project.title}
                        width={1600}
                        height={1066}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                      <CaseStudyVisual type={project.visualType} />
                    </div>
                  )}
                </div>

                <div className="pb-6 border-b border-[#FFFFFF]/20 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[14px] sm:text-[16px] font-semibold uppercase tracking-wide text-[#FFFFFF]/60">
                      {project.role} · {project.timeline}
                    </p>
                    <h3 className="mt-1 text-[22px] sm:text-[26px] font-bold uppercase leading-[1.15] text-[#FFFFFF] group-hover:text-[#B8FF34] transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
