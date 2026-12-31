import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

export function BannerSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  // Replicates Framer's scroll-linked perspective(1200px) scale(1.2 -> 1.0)
  const scale = useTransform(smoothProgress, [0, 1], [1.2, 1]);

  return (
    <section ref={containerRef} className="w-full bg-[#000000] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-16 sm:pt-24 lg:pt-[100px] flex flex-col gap-5">
        <div className="w-full overflow-hidden rounded-[10px] aspect-[16/9] sm:aspect-[1.875/1] bg-[#0A0A0A]">
          <motion.div
            style={prefersReducedMotion ? undefined : { scale, transformPerspective: 1200 }}
            className="h-full w-full will-change-transform"
          >
            <img
              src="/images/hero-studio.jpg"
              alt="UI/UX design system wave and wireframe interface visual"
              width={1600}
              height={900}
              fetchPriority="high"
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </div>

        <p className="max-w-[560px] font-body text-[16px] sm:text-[18px] leading-[26px] text-[#FFFFFF]/85">
          From multi-platform ride-hailing apps to healthcare PWAs and e-commerce, I turn user insights into scalable design systems and clear product flows.
        </p>
      </div>
    </section>
  );
}
