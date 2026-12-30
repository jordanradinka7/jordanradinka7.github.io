import { motion } from 'framer-motion';
import {
  CircularStampBadge,
  TextRollLink,
  ToggleShape,
} from './MotionPrimitives';
import { smoothScrollToHash } from '../utils/scroll';

const EMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=jordanradinka7@gmail.com';

export function Footer() {
  return (
    <footer className="w-full bg-[#000000] text-[#FFFFFF]">
      {/* Final CTA Block */}
      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-24 sm:pt-32 lg:pt-[140px]">
        <motion.div
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 150, damping: 40, mass: 1 }}
          className="relative flex flex-col items-center text-center border-t border-[#FFFFFF]/15 pt-16 sm:pt-20"
        >
          {/* Website Ornaments: Symmetrical ToggleShape flanking LET'S COLLABORATE */}
          <div className="mb-7 sm:mb-8 flex flex-nowrap items-center justify-center gap-2.5 sm:gap-4">
            <ToggleShape />
            <span className="inline-flex items-center whitespace-nowrap rounded-[3px] bg-[#B8FF34] px-3 sm:px-[20px] py-[4px] sm:py-[3px] text-[11px] sm:text-[14px] font-semibold uppercase leading-[18px] sm:leading-[20px] tracking-[1.5px] sm:tracking-[3px] text-[#000000]">
              LET&apos;S COLLABORATE
            </span>
            <ToggleShape />
          </div>

          <CircularStampBadge
            size={96}
            className="hidden lg:block absolute left-4 top-12 opacity-85"
          />
          <CircularStampBadge
            size={96}
            className="hidden lg:block absolute right-4 top-12 opacity-85"
          />

          <h2 className="max-w-5xl text-[2.6rem] sm:text-[5.25rem] lg:text-[7rem] font-bold uppercase leading-[0.94] sm:leading-[0.9] tracking-[-0.045em] text-[#FFFFFF]">
            LET&apos;S BUILD PRODUCTS USERS LOVE
          </h2>

          <p className="mt-5 sm:mt-6 max-w-2xl text-[15px] sm:text-[20px] font-semibold uppercase leading-[23px] sm:leading-[28px] text-[#FFFFFF]/85">
            &ldquo;Open to UI/UX Designer and Product Manager roles, bringing user research, unified design systems, and cross-functional execution to your team.&rdquo;
          </p>

          <div className="mt-8 w-full max-w-[320px] sm:max-w-none flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <a
              href={EMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center min-h-[46px] sm:min-h-[44px] rounded-[3px] bg-[#FFFFFF] px-4 sm:px-5 py-2.5 text-[13px] sm:text-[16px] font-semibold uppercase leading-[20px] text-[#000000] hover:bg-[#D2FF98] transition-colors"
            >
              jordanradinka7@gmail.com
            </a>
            <a
              href="/Jordan-UIUX-CV.pdf"
              download="Jordan-UIUX-CV.pdf"
              className="inline-flex w-full sm:w-auto items-center justify-center min-h-[46px] sm:min-h-[44px] rounded-[3px] border border-[#FFFFFF]/40 px-4 sm:px-5 py-2.5 text-[13px] sm:text-[16px] font-semibold uppercase leading-[20px] text-[#FFFFFF] hover:border-[#B8FF34] hover:text-[#B8FF34] transition-colors"
            >
              Download Resume
            </a>
          </div>

          <div className="pt-14 sm:pt-16 flex flex-wrap items-center justify-center gap-10">
            <TextRollLink label="EMAIL" href={EMAIL_COMPOSE_URL} showArrow external />
            <TextRollLink
              label="LINKEDIN"
              href="https://www.linkedin.com/in/jordan-radinka"
              showArrow
              external
            />
          </div>
        </motion.div>
      </div>

      {/* Giant Wordmark + Bottom Bar */}
      <div className="mx-auto max-w-[1420px] px-5 sm:px-10 pt-24 sm:pt-36 lg:pt-[160px] flex flex-col gap-10 sm:gap-[55px]">
        <motion.div
          initial={{ opacity: 0.001, y: 50, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 140, damping: 36, mass: 1 }}
          className="relative w-full text-center overflow-hidden will-change-transform"
        >
          <CircularStampBadge
            size={110}
            className="hidden md:block absolute left-2 bottom-2"
          />
          <div className="text-[clamp(4.5rem,18vw,17.2rem)] font-bold uppercase leading-[0.82] tracking-[-0.03em] text-[#FFFFFF] select-none">
            JORDAN
          </div>
          <CircularStampBadge
            size={110}
            className="hidden md:block absolute right-2 bottom-2"
          />
        </motion.div>

        <div className="py-8 border-t border-[#FFFFFF]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[16px] sm:text-[20px] font-semibold uppercase leading-[20px]">
          <p className="text-[#FFFFFF]">&copy;2026 JORDAN RADINKA TADEO</p>

          <div className="flex items-center gap-3">
            <ToggleShape />
            <a
              href={EMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base text-[#FFFFFF]/80 hover:text-[#B8FF34] transition-colors lowercase"
            >
              jordanradinka7@gmail.com
            </a>
          </div>

          <TextRollLink
            label="BACK TO TOP"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollToHash('#home-hero');
            }}
          />
        </div>
      </div>
    </footer>
  );
}
