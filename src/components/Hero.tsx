import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { CircularStampBadge, TextRollLink, ToggleShape } from './MotionPrimitives';
import { smoothScrollToHash } from '../utils/scroll';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });
  const badgeY = useTransform(smoothProgress, [0, 1], [0, -48]);

  return (
    <section ref={sectionRef} id="home-hero" className="w-full bg-[#000000] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-20 sm:pt-28 lg:pt-[148px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 lg:gap-8">
          {/* Left Column: Subtitle + Oversized Masked H1 + Motifs */}
          <div className="relative lg:w-[56%] flex flex-col gap-5 sm:gap-7">
            <div className="overflow-hidden">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0.001, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9 }}
                className="text-[18px] font-semibold uppercase leading-[18px] text-[#FFFFFF]"
              >
                PORTFOLIO
              </motion.p>
            </div>

            <div className="relative max-w-[740px]">
              <h1 className="relative z-10 text-[4.25rem] sm:text-[6.25rem] xl:text-[9.375rem] font-bold uppercase leading-[0.9] tracking-[-0.05em] text-[#FFFFFF]">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={prefersReducedMotion ? false : { opacity: 0.001, y: 95 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: 0 }}
                    className="block will-change-transform"
                  >
                    UI/UX
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={prefersReducedMotion ? false : { opacity: 0.001, y: 95 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: 0.16 }}
                    className="block will-change-transform"
                  >
                    DESIGNER
                  </motion.span>
                </span>
              </h1>

              {/* Rotating Stamp Badge with Scroll Parallax */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: badgeY }}
                className="hidden sm:block absolute -top-4 right-2 md:right-8 z-0 opacity-90"
              >
                <CircularStampBadge size={90} />
              </motion.div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: 0.24 }}
              className="flex items-center gap-4"
            >
              <ToggleShape />
              <span className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF]/65">
                PRODUCT STRATEGY · DESIGN SYSTEMS · USER RESEARCH
              </span>
            </motion.div>
          </div>

          {/* Right Column: Positioning Copy + SEE ALL */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: 0.18 }}
            className="lg:w-[35%] lg:max-w-[472px] flex flex-col justify-between gap-10 lg:gap-48"
          >
            <p className="text-[16px] font-semibold uppercase leading-[22px] text-[#FFFFFF] lg:pr-10">
              Jordan Radinka Tadeo designs end-to-end mobile apps, PWAs, and unified design systems, aligning user research with product roadmaps and engineering delivery.
            </p>

            <div className="flex items-center justify-between lg:justify-end">
              <TextRollLink
                label="SEE ALL"
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollToHash('#work');
                }}
                className="underline underline-offset-4"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
