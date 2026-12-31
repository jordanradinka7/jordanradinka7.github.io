import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { CaseStudyVisual } from './CaseStudyVisual';
import { ProjectUiShowcase } from './ProjectUiShowcase';

interface ProjectDetailPageProps {
  project: CaseStudy;
  onNavigateHome: (hash?: string) => void;
  onSelectProject: (project: CaseStudy) => void;
}

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 105,
  damping: 24,
  mass: 0.9,
};

function NarrativeRow({
  heading,
  children,
  delay = 0,
}: {
  heading: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0.001, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ ...SPRING_TRANSITION, delay }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
    >
      <div className="lg:col-span-5 flex items-center gap-3.5">
        <span className="h-5 w-5 rounded-full bg-[#B8FF34] shrink-0" aria-hidden="true" />
        <h2 className="text-2xl sm:text-[32px] font-semibold uppercase leading-[1.15] tracking-[-0.03em] text-[#FFFFFF]">
          {heading}
        </h2>
      </div>
      <div className="lg:col-span-7 space-y-6 font-body text-lg sm:text-[22px] leading-[1.4] tracking-[0.2px] text-[#FFFFFF]/90">
        {children}
      </div>
    </motion.div>
  );
}

export function ProjectDetailPage({
  project,
  onNavigateHome,
  onSelectProject,
}: ProjectDetailPageProps) {
  const heroMockupRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroMockupRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });
  const mockupScale = useTransform(smoothProgress, [0, 1], [1.12, 1]);

  const currentIdx = CASE_STUDIES.findIndex((item) => item.id === project.id);
  const nextProject = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  return (
    <article className="w-full bg-[#000000] text-[#FFFFFF]">
      {/* Breadcrumb & Editorial Hero */}
      <section className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-10 sm:pt-14 pb-16 sm:pb-24">
        <motion.nav
          initial={prefersReducedMotion ? false : { opacity: 0.001, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_TRANSITION}
          aria-label="Breadcrumb"
          className="mb-10 sm:mb-16 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFFFFF]/60"
        >
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="hover:text-[#B8FF34] transition-colors py-1"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onNavigateHome('#work')}
            className="hover:text-[#B8FF34] transition-colors py-1"
          >
            Work
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#B8FF34]">{project.title}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div
              className="pointer-events-none absolute -top-3 right-4 sm:right-12 h-[64px] w-[64px] sm:h-[74px] sm:w-[74px] rounded-full bg-[#B8FF34]/90"
              aria-hidden="true"
            />
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_TRANSITION, delay: 0.03 }}
              className="relative z-10 font-mono text-xs uppercase tracking-[0.2em] text-[#FFFFFF]/65 block mb-4"
            >
              {project.category}
            </motion.span>
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_TRANSITION, delay: 0.08 }}
              className="relative z-10 text-[2.75rem] sm:text-[4.25rem] xl:text-[5.25rem] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#FFFFFF] will-change-transform"
            >
              {project.title}
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_TRANSITION, delay: 0.14 }}
            className="lg:col-span-6 font-body text-xl sm:text-2xl leading-[1.38] tracking-[0.2px] text-[#FFFFFF]/90 max-w-2xl lg:ml-auto"
          >
            {project.description}
          </motion.p>
        </div>
      </section>

      {/* Full-Width Showcase Mockup */}
      <section className="mx-auto max-w-[1920px] px-5 sm:px-10">
        <div
          ref={heroMockupRef}
          className="relative w-full aspect-[16/9] sm:aspect-[2/1] max-h-[800px] rounded-[5px] overflow-hidden bg-[#0A0A0A]"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { scale: mockupScale, transformPerspective: 1200 }
            }
            className="h-full w-full will-change-transform"
          >
            {project.heroImage ? (
              <img
                src={project.heroImage}
                alt={project.heroImageAlt ?? project.title}
                width={1600}
                height={1066}
                fetchPriority="high"
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <CaseStudyVisual type={project.visualType} />
            )}
          </motion.div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="mx-auto max-w-[1920px] px-5 sm:px-10 py-14 sm:py-20">
        <motion.dl
          initial={prefersReducedMotion ? false : { opacity: 0.001, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={SPRING_TRANSITION}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          <div className="space-y-2">
            <dt className="text-lg sm:text-[20px] font-semibold uppercase tracking-tight text-[#FFFFFF]">
              Role
            </dt>
            <dd className="font-mono text-sm sm:text-base uppercase tracking-wider text-[#FFFFFF]/75">
              [ {project.role} ]
            </dd>
          </div>
          <div className="space-y-2">
            <dt className="text-lg sm:text-[20px] font-semibold uppercase tracking-tight text-[#FFFFFF]">
              Timeline
            </dt>
            <dd className="font-mono text-sm sm:text-base uppercase tracking-wider text-[#FFFFFF]/75">
              [ {project.timeline} ]
            </dd>
          </div>
          <div className="space-y-2">
            <dt className="text-lg sm:text-[20px] font-semibold uppercase tracking-tight text-[#FFFFFF]">
              Platform
            </dt>
            <dd className="font-mono text-sm sm:text-base uppercase tracking-wider text-[#FFFFFF]/75">
              [ {project.platform} ]
            </dd>
          </div>
          <div className="space-y-2">
            <dt className="text-lg sm:text-[20px] font-semibold uppercase tracking-tight text-[#FFFFFF]">
              Deliverables
            </dt>
            <dd className="font-mono text-sm sm:text-base uppercase tracking-wider text-[#FFFFFF]/75">
              [ {project.deliverables} ]
            </dd>
          </div>
        </motion.dl>
      </section>

      {/* Interactive UI Showcase */}
      <ProjectUiShowcase project={project} />

      {/* Case Study Narrative: Summary, Challenge & Approach */}
      <section className="mx-auto max-w-[1920px] px-5 sm:px-14 lg:px-[94px] py-16 sm:py-24 space-y-16 sm:space-y-24">
        <NarrativeRow heading="Project Summary">
          <p>{project.summary}</p>
        </NarrativeRow>

        <NarrativeRow heading="Challenge & Approach" delay={0.05}>
          <p>{project.problem}</p>
          <p className="text-[#FFFFFF] font-semibold">{project.approach}</p>
        </NarrativeRow>
      </section>

      {/* Design Process */}
      <section className="mx-auto max-w-[1920px] px-5 sm:px-10 py-14 sm:py-20 border-y border-[#FFFFFF]/15">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
            DESIGN PROCESS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#FFFFFF]/15">
          {project.designProcess.map((phase, idx) => (
            <motion.div
              key={phase.step}
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ ...SPRING_TRANSITION, delay: idx * 0.06 }}
              className={`flex flex-col gap-3 ${idx > 0 ? 'lg:pl-8' : ''} ${
                idx < project.designProcess.length - 1 ? 'lg:pr-8' : ''
              }`}
            >
              <h3 className="text-2xl font-bold uppercase tracking-tight text-[#FFFFFF]">
                {phase.title}
              </h3>
              <p className="font-body text-sm sm:text-base leading-relaxed text-[#FFFFFF]/75">
                {phase.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Case Study Narrative: Outcome & Lessons Learned */}
      <section className="mx-auto max-w-[1920px] px-5 sm:px-14 lg:px-[94px] py-16 sm:py-24 space-y-16 sm:space-y-24">
        <NarrativeRow heading="Outcome & Impact">
          <p>{project.outcome}</p>
          <p className="text-[#FFFFFF] font-semibold">{project.finalOutcome}</p>
        </NarrativeRow>

        <NarrativeRow heading="Lessons Learned" delay={0.05}>
          <p>{project.lessonsLearned}</p>
          <p className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF]/55 pt-2">
            Tools · {project.tools.join(' · ')}
          </p>
        </NarrativeRow>
      </section>

      {/* Bottom Navigation: Back to Work & Next Portfolio */}
      <section className="mx-auto max-w-[1920px] px-5 sm:px-10 pt-12 pb-12 sm:pb-16 border-t border-[#FFFFFF]/15">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => onNavigateHome('#work')}
            className="group inline-flex items-center justify-between sm:justify-start gap-4 min-h-[68px] sm:min-w-[260px] px-6 py-3.5 rounded-[3px] border border-[#FFFFFF]/40 text-[#FFFFFF] hover:border-[#B8FF34] hover:text-[#B8FF34] transition-colors"
          >
            <ArrowLeft
              className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <div className="text-right sm:text-left">
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#FFFFFF]/60 group-hover:text-[#B8FF34]/80">
                Portfolio
              </span>
              <span className="text-base sm:text-lg font-bold uppercase">Back to Work</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="group inline-flex items-center justify-between sm:justify-end gap-4 min-h-[68px] sm:min-w-[260px] px-6 py-3.5 rounded-[3px] border border-[#FFFFFF]/40 text-[#FFFFFF] hover:border-[#B8FF34] hover:text-[#B8FF34] transition-colors"
          >
            <div className="text-left sm:text-right">
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#FFFFFF]/60 group-hover:text-[#B8FF34]/80">
                {nextProject.title}
              </span>
              <span className="text-base sm:text-lg font-bold uppercase">Next Portfolio</span>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>
    </article>
  );
}
