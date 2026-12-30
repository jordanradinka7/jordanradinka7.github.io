import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { X } from 'lucide-react';
import { EXPERIENCE_LIST, type ExperienceItem } from '../data/portfolioData';
import { DiagonalArrow, NeonTagPill } from './MotionPrimitives';

export function AboutSection() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedExperience) {
        setSelectedExperience(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedExperience]);

  useEffect(() => {
    if (!selectedExperience) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedExperience]);

  return (
    <section
      id="about"
      className="w-full bg-[#000000] text-[#FFFFFF] scroll-mt-10"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-24 sm:pt-32 lg:pt-[160px] pb-20 lg:pb-[140px]">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-5 max-w-[680px]">
            <motion.h2
              initial={{ opacity: 0.001, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 150, damping: 40, mass: 1 }}
              className="text-[3.125rem] sm:text-[4.375rem] lg:text-[5.625rem] font-bold uppercase leading-[0.96] tracking-[-0.045em] text-[#FFFFFF]"
            >
              ABOUT JORDAN
            </motion.h2>
            <p className="text-[18px] sm:text-[20px] font-semibold uppercase leading-[28px] sm:leading-[32px] tracking-[0.4px] text-[#FFFFFF]/90">
              Results-oriented UI/UX Designer and Product Manager experienced in turning user research and business goals into shipped digital products.
            </p>
          </div>

          <NeonTagPill label="let's work together" />
        </div>

        {/* 2-Column Content */}
        <div className="pt-14 sm:pt-20 lg:pt-[124px] pb-10 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-[100px] items-start">
          {/* Left Portrait with Scroll-Linked Scale */}
          <div ref={portraitRef} className="lg:col-span-5">
            <div className="w-full aspect-[0.83/1] overflow-hidden rounded-[4px] bg-[#0A0A0A]">
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { scale: portraitScale, transformPerspective: 1200 }
                }
                className="h-full w-full will-change-transform"
              >
                <img
                  src="/images/jordan-portrait.jpg"
                  alt="Portrait of Jordan Radinka Tadeo"
                  width={1200}
                  height={1600}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Bio + Experience List + Mission */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div>
              <span className="block text-[18px] font-semibold uppercase text-[#FFFFFF]/70 mb-3">
                [ ABOUT ME ]
              </span>
              <p className="font-body text-[20px] sm:text-[22px] leading-[29px] tracking-[0.2px] text-[#FFFFFF]">
                I am Jordan Radinka Tadeo, a UI/UX Designer and Product Manager with hands-on experience leading end-to-end UX across ride-hailing ecosystems (Customer, Driver, and Merchant apps), healthcare PWAs, digital book e-commerce, and 18+ client websites.
              </p>
            </div>

            {/* Work Experience Rows (Portz Award-row aesthetic + View details popup) */}
            <div id="experience" className="pt-2 scroll-mt-16">
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-[18px] sm:text-[20px] font-semibold uppercase text-[#FFFFFF]">
                  Work Experience
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF]/55">
                  Click any role for details
                </span>
              </div>

              <div className="border-t border-[#FFFFFF]/25">
                {EXPERIENCE_LIST.map((item, idx) => {
                  const isFirst = idx === 0;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={prefersReducedMotion ? false : { opacity: 0.001, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{
                        type: 'spring',
                        stiffness: 150,
                        damping: 40,
                        mass: 1,
                        delay: idx * 0.06,
                      }}
                      onClick={() => setSelectedExperience(item)}
                      aria-haspopup="dialog"
                      className={`group w-full text-left border-b px-3 sm:px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${
                        isFirst
                          ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#000000] hover:bg-[#D2FF98]'
                          : 'border-[#FFFFFF]/20 bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF]/10'
                      }`}
                    >
                      <div>
                        <div className="text-[14px] sm:text-[15px] font-bold uppercase tracking-[-0.3px]">
                          {item.company}
                        </div>
                        <div
                          className={`text-xs font-mono uppercase tracking-wider mt-0.5 ${
                            isFirst ? 'text-[#000000]/75' : 'text-[#FFFFFF]/65'
                          }`}
                        >
                          {item.role}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <span className="text-[13px] sm:text-[14px] font-bold uppercase tracking-[-0.3px]">
                          {item.period}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider ${
                            isFirst
                              ? 'text-[#000000]'
                              : 'text-[#B8FF34] group-hover:translate-x-0.5 transition-transform'
                          }`}
                        >
                          <span>View details</span>
                          <DiagonalArrow />
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-[18px] font-semibold uppercase text-[#FFFFFF]/70 mb-3">
                [ MY MISSION ]
              </span>
              <p className="font-body text-[20px] sm:text-[22px] leading-[29px] tracking-[0.2px] text-[#FFFFFF]">
                Creating intuitive, user-validated interfaces and unified design systems that improve product adoption and accelerate engineering handoff.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/Jordan-UIUX-CV.pdf"
            download="Jordan-UIUX-CV.pdf"
            className="inline-flex items-center justify-center min-h-[44px] rounded-[3px] bg-[#FFFFFF] px-4 py-2 text-[16px] font-semibold uppercase leading-[20px] text-[#000000] hover:bg-[#D2FF98] transition-colors"
          >
            Download Resume
          </a>
          <span className="text-[18px] font-semibold uppercase text-[#FFFFFF]/80">
            [ EST. 2021 ]
          </span>
        </div>
      </div>

      {/* Experience Details & Achievements Modal rendered in document.body portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedExperience && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/85 backdrop-blur-sm overflow-y-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby="experience-modal-title"
                onClick={() => setSelectedExperience(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-4xl bg-[#0A0A0A] border border-[#FFFFFF]/20 text-[#FFFFFF] my-4 sm:my-8 overflow-hidden rounded-[4px] flex flex-col max-h-[90vh]"
                >
                  {/* Editorial Header */}
                  <div className="flex items-start justify-between gap-6 border-b border-[#FFFFFF]/15 px-6 py-6 sm:px-9 sm:py-8 bg-[#000000]">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 font-mono text-xs uppercase tracking-widest">
                        <span className="text-[#B8FF34] font-semibold">
                          {selectedExperience.period}
                        </span>
                        <span className="text-[#FFFFFF]/30" aria-hidden="true">/</span>
                        <span className="text-[#FFFFFF]/70">
                          {selectedExperience.role}
                        </span>
                      </div>
                      <h3
                        id="experience-modal-title"
                        className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-tight leading-[1.02]"
                      >
                        {selectedExperience.company}
                      </h3>
                      <p className="mt-3 font-body text-sm sm:text-base text-[#FFFFFF]/80 leading-relaxed max-w-2xl">
                        {selectedExperience.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedExperience(null)}
                      aria-label="Close experience details"
                      className="min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-[3px] border border-[#FFFFFF]/25 bg-transparent text-[#FFFFFF] hover:bg-[#B8FF34] hover:border-[#B8FF34] hover:text-[#000000] transition-colors"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Scrollable Editorial Body */}
                  <div className="overflow-y-auto flex-1">
                    {/* Open Metric Strip (no nested box) */}
                    {selectedExperience.highlights.length > 0 && (
                      <div className="border-b border-[#FFFFFF]/15 px-6 py-5 sm:px-9 sm:py-6">
                        {selectedExperience.highlights.some((hl) => hl.value) ? (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 sm:gap-y-0 sm:divide-x sm:divide-[#FFFFFF]/15">
                            {selectedExperience.highlights.map((hl, index) => (
                              <div
                                key={hl.label}
                                className={index > 0 ? 'sm:pl-8' : 'pr-4'}
                              >
                                <div className="text-3xl sm:text-4xl font-bold text-[#FFFFFF] tabular-nums leading-none tracking-tight">
                                  {hl.value}
                                </div>
                                <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/60">
                                  {hl.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="border-l-2 border-[#B8FF34] pl-4 py-0.5">
                            <span className="block font-mono text-[11px] uppercase tracking-widest text-[#B8FF34] mb-1">
                              Key Outcome
                            </span>
                            <p className="text-base sm:text-lg font-semibold tracking-tight text-[#FFFFFF]">
                              {selectedExperience.highlights[0]?.label}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 2-Column Scannable Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-12">
                      {/* Left Rail: Quick Context for HR/Recruiters */}
                      <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#FFFFFF]/15 px-6 py-6 sm:px-9 sm:py-8 space-y-6 bg-[#070707]">
                        <div>
                          <span className="block font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/50 mb-1.5">
                            Role
                          </span>
                          <p className="text-sm font-medium text-[#FFFFFF]/90">
                            {selectedExperience.role}
                          </p>
                        </div>

                        <div>
                          <span className="block font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/50 mb-1.5">
                            Timeline
                          </span>
                          <p className="text-sm font-medium text-[#FFFFFF]/90">
                            {selectedExperience.period}
                          </p>
                        </div>

                        <div>
                          <span className="block font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/50 mb-2">
                            Focus Areas
                          </span>
                          <p className="font-mono text-xs leading-relaxed text-[#FFFFFF]/75">
                            {selectedExperience.tags.join('  ·  ')}
                          </p>
                        </div>
                      </aside>

                      {/* Right Column: Structured Contributions */}
                      <div className="md:col-span-8 px-6 py-6 sm:px-9 sm:py-8">
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/50 mb-4">
                          Key Contributions &amp; Impact
                        </h4>
                        <div className="divide-y divide-[#FFFFFF]/10">
                          {selectedExperience.details.map((item) => (
                            <div
                              key={item.label}
                              className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                            >
                              <div className="sm:col-span-4 text-xs sm:text-[13px] font-semibold uppercase tracking-wide text-[#FFFFFF]">
                                {item.label}
                              </div>
                              <p className="sm:col-span-8 font-body text-sm text-[#FFFFFF]/75 leading-relaxed">
                                {item.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clean Footer Bar */}
                  <div className="border-t border-[#FFFFFF]/15 px-6 py-4 sm:px-9 flex items-center justify-end bg-[#000000]">
                    <button
                      type="button"
                      onClick={() => setSelectedExperience(null)}
                      className="min-h-[44px] px-6 py-2 rounded-[3px] bg-[#FFFFFF] text-[#000000] hover:bg-[#D2FF98] text-xs font-semibold uppercase tracking-widest transition-colors shrink-0"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
