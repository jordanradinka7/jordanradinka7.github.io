import { motion } from 'framer-motion';
import { FAVOURITE_STACK, type StackItem } from '../data/portfolioData';
import { NeonTagPill } from './MotionPrimitives';

function StackLogo({ type }: { type: StackItem['iconType'] }) {
  if (type === 'figma') {
    return (
      <div
        className="h-[56px] w-[56px] sm:h-[64px] sm:w-[64px] shrink-0 rounded-[8px] bg-[#111111] border border-[#FFFFFF]/15 flex items-center justify-center p-3"
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 60" className="h-full w-full">
          <path d="M10 0H20V20H10A10 10 0 0 1 10 0Z" fill="#F24E1E" />
          <path d="M20 0H30A10 10 0 0 1 30 20H20V0Z" fill="#FF7262" />
          <path d="M10 20H20V40H10A10 10 0 0 1 10 20Z" fill="#A259FF" />
          <circle cx="30" cy="30" r="10" fill="#1ABCFE" />
          <path d="M10 40H20V50A10 10 0 1 1 10 40Z" fill="#0ACF83" />
        </svg>
      </div>
    );
  }

  if (type === 'xd') {
    return (
      <div
        className="h-[56px] w-[56px] sm:h-[64px] sm:w-[64px] shrink-0 rounded-[8px] bg-[#470137] border border-[#FF61F6]/50 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 50 50" className="h-full w-full">
          <text
            x="25"
            y="32"
            textAnchor="middle"
            fill="#FF61F6"
            fontSize="22"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
            letterSpacing="-0.5"
          >
            Xd
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'photoshop') {
    return (
      <div
        className="h-[56px] w-[56px] sm:h-[64px] sm:w-[64px] shrink-0 rounded-[8px] bg-[#001E36] border border-[#31A8FF]/50 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 50 50" className="h-full w-full">
          <text
            x="25"
            y="32"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="22"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
            letterSpacing="-0.5"
          >
            Ps
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'illustrator') {
    return (
      <div
        className="h-[56px] w-[56px] sm:h-[64px] sm:w-[64px] shrink-0 rounded-[8px] bg-[#330000] border border-[#FF9A00]/50 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 50 50" className="h-full w-full">
          <text
            x="25"
            y="32"
            textAnchor="middle"
            fill="#FF9A00"
            fontSize="22"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
            letterSpacing="-0.5"
          >
            Ai
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="h-[56px] w-[56px] sm:h-[64px] sm:w-[64px] shrink-0 rounded-[8px] bg-[#111111] border border-[#B8FF34]/50 flex items-center justify-center p-3"
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="h-full w-full" fill="none">
        <rect x="4" y="4" width="10" height="10" rx="2" stroke="#B8FF34" strokeWidth="2" />
        <rect x="18" y="4" width="10" height="10" rx="2" fill="#B8FF34" />
        <rect x="4" y="18" width="10" height="10" rx="2" fill="#B8FF34" />
        <rect x="18" y="18" width="10" height="10" rx="2" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function StackSection() {
  return (
    <section id="stack" className="w-full bg-[#000000] text-[#FFFFFF] scroll-mt-10">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-20 sm:pt-32 lg:pt-[120px] pb-10 sm:pb-12">
        {/* Sticky Header (matches Portz sticky header over stack list) */}
        <div className="lg:sticky lg:top-0 z-10 bg-[#000000] pt-5 pb-10 sm:pb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <h2 className="text-[3.125rem] sm:text-[4.375rem] lg:text-[5.625rem] font-bold uppercase leading-[0.96] tracking-[-0.045em] text-[#FFFFFF]">
              FAVOURITE
              <br />
              STACK
            </h2>
            <p className="text-[18px] sm:text-[20px] font-semibold uppercase leading-[26px] tracking-[0.4px] text-[#FFFFFF]/85">
              EXPLORE MY CORE <span className="underline underline-offset-4">DESIGN TOOLS</span>
            </p>
          </div>

          <NeonTagPill label="my skill" />
        </div>

        {/* Right-aligned Stack List */}
        <div className="w-full max-w-[839px] ml-auto pt-4 flex flex-col gap-12 sm:gap-[65px]">
          {FAVOURITE_STACK.map((tool, idx) => (
            <motion.article
              key={tool.id}
              initial={{ opacity: 0.001, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ type: 'spring', stiffness: 105, damping: 24, mass: 0.9, delay: idx * 0.06 }}
              className="group flex flex-col sm:flex-row items-start gap-6 sm:gap-10 pb-10 border-b border-[#A3A3A3]/30 last:border-b-0 last:pb-0 hover:border-[#B8FF34]/50 transition-colors"
            >
              <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <StackLogo type={tool.iconType} />
              </div>

              <div className="flex-1 flex flex-col gap-3">
                <h3 className="text-[26px] sm:text-[30px] font-bold uppercase leading-[30px] tracking-[-0.6px] text-[#FFFFFF]">
                  {tool.name}
                </h3>

                <div className="text-[18px] sm:text-[22px] font-semibold uppercase leading-[22px] tracking-[-0.2px] text-[#FFFFFF]/70">
                  {tool.category}
                </div>

                <p className="font-body text-[18px] sm:text-[22px] leading-[28px] tracking-[0.2px] text-[#FFFFFF]/85">
                  {tool.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
