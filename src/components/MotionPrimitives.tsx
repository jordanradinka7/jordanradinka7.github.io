import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface TextRollLinkProps {
  label: string;
  href: string;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  showArrow?: boolean;
  external?: boolean;
}

export function DiagonalArrow({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 shrink-0 rotate-[50deg] ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z" />
    </svg>
  );
}

/**
 * Replicates Framer's vertical slot-machine text-roll hover effect:
 * two stacked copies inside an overflow-hidden 20px container.
 */
export function TextRollLink({
  label,
  href,
  className = '',
  onClick,
  showArrow = false,
  external = false,
}: TextRollLinkProps) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const innerContent = (
    <span className="inline-flex items-center gap-1.5">
      <span>{label}</span>
      {showArrow && <DiagonalArrow />}
    </span>
  );

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`relative inline-flex items-start h-[22px] overflow-hidden align-middle text-[16px] font-semibold uppercase leading-[22px] text-[#FFFFFF] ${className}`}
    >
      <motion.span
        animate={prefersReducedMotion ? undefined : { y: hovered ? -22 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.7 }}
        className="flex flex-col h-[44px] shrink-0 will-change-transform"
      >
        <span className="flex h-[22px] shrink-0 items-center">{innerContent}</span>
        <span className="flex h-[22px] shrink-0 items-center text-[#B8FF34]" aria-hidden="true">
          {innerContent}
        </span>
      </motion.span>
    </a>
  );
}

export function ToggleShape({ className = '' }: { className?: string }) {
  return (
    <span
      className={`relative inline-block h-[22px] w-[40px] shrink-0 ${className}`}
      aria-hidden="true"
    >
      <span className="absolute left-[3px] top-0 h-[22px] w-[20px] rounded-[50px] bg-[#FFFFFF]" />
      <span className="absolute right-0 top-0 h-[22px] w-[20px] rounded-[50px] border border-[#FFFFFF] bg-[#000000]" />
    </span>
  );
}

export function NeonTagPill({
  label,
  className = '',
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-[10px] ${className}`}>
      <span className="inline-block h-[18px] w-[18px] rounded-[10px] bg-[#FFFFFF]" aria-hidden="true" />
      <span className="inline-flex items-center rounded-[3px] bg-[#B8FF34] px-[20px] py-[3px] text-[14px] font-semibold uppercase leading-[20px] tracking-[3px] text-[#000000]">
        {label}
      </span>
    </div>
  );
}

export function CircularStampBadge({
  size = 90,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 18, repeat: Infinity, ease: 'linear' }
      }
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <path
            id={`badge-circle-${size}`}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle cx="60" cy="60" r="14" fill="#B8FF34" />
        <text
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="2.4"
        >
          <textPath href={`#badge-circle-${size}`} startOffset="0%">
            UI/UX DESIGNER • PRODUCT SYSTEMS •
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
}
