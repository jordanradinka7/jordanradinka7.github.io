import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { PROCESS_STEPS, type ProcessStep } from '../data/portfolioData';

function ProcessIcon({ type }: { type: ProcessStep['iconType'] }) {
  if (type === 'planning') {
    return (
      <svg
        viewBox="0 0 64 64"
        className="h-[58px] w-[58px] sm:h-[64px] sm:w-[64px] shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="plan-plate" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#262626" />
            <stop offset="100%" stopColor="#0D0D0D" />
          </linearGradient>
          <radialGradient id="plan-orb" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#E6FFAD" />
            <stop offset="65%" stopColor="#B8FF34" />
            <stop offset="100%" stopColor="#6EA800" />
          </radialGradient>
        </defs>
        {/* Back depth card */}
        <rect x="14" y="14" width="42" height="42" rx="10" fill="#171717" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.2" />
        {/* Elevated front card */}
        <rect x="8" y="8" width="42" height="42" rx="10" fill="url(#plan-plate)" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.4" />
        {/* Top specular highlight */}
        <path d="M16 9.5H42" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
        {/* Dimensional research lens orb */}
        <circle cx="24" cy="23" r="7.5" fill="url(#plan-orb)" />
        <circle cx="22" cy="21" r="2" fill="#FFFFFF" fillOpacity="0.7" />
        {/* Structured lines */}
        <rect x="16" y="35" width="26" height="3.5" rx="1.75" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="16" y="41.5" width="17" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
    );
  }

  if (type === 'strategy') {
    return (
      <svg
        viewBox="0 0 64 64"
        className="h-[58px] w-[58px] sm:h-[64px] sm:w-[64px] shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="iso-lime" x1="12" y1="8" x2="52" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D9FF85" />
            <stop offset="100%" stopColor="#94DE0A" />
          </linearGradient>
          <linearGradient id="iso-dark" x1="10" y1="24" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2B2B2B" />
            <stop offset="100%" stopColor="#121212" />
          </linearGradient>
        </defs>
        {/* Bottom isometric layer */}
        <path
          d="M32 34L54 43L32 52L10 43L32 34Z"
          fill="#141414"
          stroke="#FFFFFF"
          strokeOpacity="0.3"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Middle isometric layer */}
        <path
          d="M32 23L54 32L32 41L10 32L32 23Z"
          fill="url(#iso-dark)"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Top glowing lime system layer */}
        <path
          d="M32 10L54 19L32 28L10 19L32 10Z"
          fill="url(#iso-lime)"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Side thickness accent */}
        <path
          d="M10 19V22.5L32 31.5V28L10 19Z"
          fill="#6FA800"
        />
        <path
          d="M54 19V22.5L32 31.5V28L54 19Z"
          fill="#558200"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      className="h-[58px] w-[58px] sm:h-[64px] sm:w-[64px] shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="badge-metal" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#333333" />
          <stop offset="100%" stopColor="#0E0E0E" />
        </linearGradient>
        <radialGradient id="badge-core" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#B8FF34" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#B8FF34" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="check-grad" x1="20" y1="22" x2="44" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4FF9E" />
          <stop offset="100%" stopColor="#A6F516" />
        </linearGradient>
      </defs>
      {/* Outer dimensional ring */}
      <circle cx="32" cy="32" r="24" fill="url(#badge-metal)" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="19" fill="url(#badge-core)" stroke="#B8FF34" strokeOpacity="0.35" strokeWidth="1" />
      {/* Sculpted checkmark */}
      <path
        d="M22.5 32.5L29 39L42 25"
        stroke="url(#check-grad)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProcessSection() {
  const stickyImgRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stickyImgRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });
  const stickyImgScale = useTransform(smoothProgress, [0, 1], [1.12, 1]);

  return (
    <section id="process" className="w-full bg-[#000000] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-20 sm:pt-32 lg:pt-[180px] flex flex-col gap-16 lg:gap-[70px]">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9 }}
          className="text-center flex flex-col items-center gap-3"
        >
          <span className="text-[18px] sm:text-[24px] font-semibold uppercase leading-[28px] text-[#FFFFFF]">
            HOW I DELIVER
          </span>
          <h2 className="text-[2.75rem] sm:text-[4.375rem] font-bold uppercase leading-[1.05] tracking-[-0.045em] text-[#FFFFFF]">
            DISCOVER MY WORK METHOD
          </h2>
          <span className="text-[13px] sm:text-[18px] font-semibold uppercase leading-[26px] text-[#FFFFFF]/70 max-w-5xl sm:whitespace-nowrap">
            [ TURNING USER INSIGHTS INTO SCALABLE PRODUCTS &amp; DESIGN SYSTEMS ]
          </span>
        </motion.div>

        {/* 2-Column Content: Sticky Left Image + Scrolling Right Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-[81px] items-start">
          <div ref={stickyImgRef} className="lg:col-span-5 lg:sticky lg:top-10">
            <div className="w-full aspect-[4/3] lg:h-[408px] overflow-hidden rounded-[4px] bg-[#0A0A0A]">
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { scale: stickyImgScale, transformPerspective: 1200 }
                }
                className="h-full w-full will-change-transform"
              >
                <img
                  src="/images/process-wave.jpg"
                  alt="Black and green wavy lines abstract background"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.article
                key={step.id}
                initial={{ opacity: 0.001, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: idx * 0.08 }}
                className="pb-12 sm:pl-5 border-b border-[#A3A3A3]/40 flex flex-col gap-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[24px] font-bold uppercase leading-[28px] text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <ProcessIcon type={step.iconType} />
                </div>

                <p className="font-body text-[20px] leading-[26px] tracking-[0.2px] text-[#FFFFFF]/85">
                  {step.description}
                </p>

                <ul className="space-y-2 text-[18px] sm:text-[20px] font-semibold leading-[28px] text-[#FFFFFF]/90">
                  {step.bullets.map((bullet) => (
                    <li key={bullet}>- {bullet}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
