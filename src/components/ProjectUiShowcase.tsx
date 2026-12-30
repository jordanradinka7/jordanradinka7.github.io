import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROJECT_HIFI_SPECS, type CaseStudy } from '../data/portfolioData';
import { CaseStudyVisual } from './CaseStudyVisual';

type ShowcaseTab = 'app' | 'flow' | 'wireframe' | 'hifi';

const SHOWCASE_TABS: { id: ShowcaseTab; label: string }[] = [
  { id: 'app', label: 'App Preview' },
  { id: 'flow', label: 'User Flow' },
  { id: 'wireframe', label: 'Wireframe' },
  { id: 'hifi', label: 'High-Fidelity UI' },
];

interface ProjectUiShowcaseProps {
  project: CaseStudy;
}

export function ProjectUiShowcase({ project }: ProjectUiShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('app');
  const prefersReducedMotion = useReducedMotion();
  const hifiSpec = PROJECT_HIFI_SPECS[project.id] ?? PROJECT_HIFI_SPECS['josal-customer'];

  return (
    <section className="mx-auto max-w-[1920px] px-5 sm:px-10 pb-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="block font-mono text-xs uppercase tracking-widest text-[#FFFFFF]/55 mb-2">
            Interactive Breakdown
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
            UI SHOWCASE
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="UI Showcase Views">
          {SHOWCASE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] px-4 py-2 rounded-[3px] font-mono text-xs uppercase tracking-widest border transition-colors ${
                  isActive
                    ? 'text-[#000000] border-[#B8FF34] font-semibold'
                    : 'bg-[#0A0A0A] text-[#FFFFFF] border-[#FFFFFF]/25 hover:border-[#FFFFFF]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="showcase-active-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[2px] bg-[#B8FF34]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border border-[#FFFFFF]/15 rounded-[5px] bg-[#070707] p-5 sm:p-8 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'app' && (
            <motion.div
              key="tab-app"
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {project.heroImage ? (
                <div className="aspect-[16/9] rounded-[4px] overflow-hidden bg-[#000000]">
                  <img
                    src={project.heroImage}
                    alt={project.heroImageAlt || `${project.title} App Preview`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-[4px] overflow-hidden border border-[#FFFFFF]/15 bg-[#050505] p-6 sm:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 border border-[#FFFFFF]/20 rounded-[4px] bg-[#0D0D0D] overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#FFFFFF]/15 bg-[#000000] font-mono text-[10px] uppercase tracking-widest text-[#FFFFFF]/65">
                        <span>josal.co.id · Desktop Responsive</span>
                        <span className="text-[#B8FF34]">Live Website</span>
                      </div>
                      <div className="p-6 sm:p-8 space-y-5">
                        <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-[#FF1A1A] font-semibold">
                          PT. JOSAL OJEK EKSPRES
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight">
                          Integrated Ride-Hailing &amp; Local Mobility Ecosystem
                        </h3>
                        <p className="font-body text-sm text-[#FFFFFF]/75 leading-relaxed">
                          {project.summary}
                        </p>
                        <div className="grid grid-cols-3 gap-3 pt-2">
                          <div className="border border-[#FFFFFF]/15 rounded-[3px] p-3 bg-[#000000]">
                            <div className="font-mono text-[10px] text-[#B8FF34]">01</div>
                            <div className="text-xs sm:text-sm font-bold uppercase mt-1">Customer App</div>
                          </div>
                          <div className="border border-[#FFFFFF]/15 rounded-[3px] p-3 bg-[#000000]">
                            <div className="font-mono text-[10px] text-[#B8FF34]">02</div>
                            <div className="text-xs sm:text-sm font-bold uppercase mt-1">Driver App</div>
                          </div>
                          <div className="border border-[#FFFFFF]/15 rounded-[3px] p-3 bg-[#000000]">
                            <div className="font-mono text-[10px] text-[#B8FF34]">03</div>
                            <div className="text-xs sm:text-sm font-bold uppercase mt-1">Merchant App</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-5 h-full">
                      <CaseStudyVisual type={project.visualType} />
                    </div>
                  </div>
                </div>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider text-[#FFFFFF]/60">
                <span>{project.platform} · {project.deliverables}</span>
                <span>{project.timeline}</span>
              </div>
            </motion.div>
          )}

          {activeTab === 'flow' && (
            <motion.div
              key="tab-flow"
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#B8FF34]">
                  PRIMARY USER FLOW · {project.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFFFFF]/55">
                  {project.userFlowSteps.length} Core Stages
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {project.userFlowSteps.map((step, idx) => (
                  <div
                    key={step}
                    className="border border-[#FFFFFF]/15 rounded-[4px] p-5 bg-[#000000] flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#B8FF34]">
                        Step 0{idx + 1}
                      </span>
                      {idx < project.userFlowSteps.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-[#FFFFFF]/40 hidden lg:block" aria-hidden="true" />
                      )}
                    </div>
                    <div className="text-base sm:text-lg font-bold uppercase leading-snug text-[#FFFFFF]">
                      {step}
                    </div>
                    <div className="pt-3 border-t border-[#FFFFFF]/10 font-mono text-[11px] uppercase tracking-wider text-[#FFFFFF]/55">
                      {idx === 0 ? 'Entry Point' : idx === project.userFlowSteps.length - 1 ? 'Completion' : 'Interaction State'}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'wireframe' && (
            <motion.div
              key="tab-wireframe"
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#B8FF34]">
                  LOW-FIDELITY WIREFRAME · {project.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFFFFF]/55">
                  {hifiSpec.gridSpec}
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 border border-dashed border-[#FFFFFF]/30 rounded-[4px] p-5 sm:p-6 bg-[#000000] space-y-3">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#FFFFFF]/50 pb-2 border-b border-dashed border-[#FFFFFF]/20">
                    <span>{project.platform} Layout Blueprint</span>
                    <span className="text-[#B8FF34]">Annotated</span>
                  </div>
                  <div className="border border-dashed border-[#FFFFFF]/35 rounded-[3px] px-3.5 py-2.5 bg-[#0A0A0A]">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-[#FFFFFF]/45">
                      01 / Header &amp; Navigation
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#FFFFFF]/90">
                      {hifiSpec.wireframeRegions.header}
                    </span>
                  </div>
                  <div className="border border-dashed border-[#B8FF34]/45 rounded-[3px] px-3.5 py-4 bg-[#B8FF34]/5">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-[#B8FF34]">
                      02 / Primary Task Zone
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#FFFFFF]">
                      {hifiSpec.wireframeRegions.primary}
                    </span>
                  </div>
                  <div className="border border-dashed border-[#FFFFFF]/30 rounded-[3px] px-3.5 py-4 bg-[#0A0A0A]">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-[#FFFFFF]/45">
                      03 / Supporting Content
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#FFFFFF]/85">
                      {hifiSpec.wireframeRegions.secondary}
                    </span>
                  </div>
                  <div className="border border-dashed border-[#FFFFFF]/45 rounded-[3px] px-3.5 py-2.5 bg-[#FFFFFF]/10">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-[#FFFFFF]/60">
                      04 / Primary Action
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#FFFFFF]">
                      {hifiSpec.wireframeRegions.cta}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#FFFFFF]/60">
                    Structure &amp; UX Decisions
                  </h4>
                  <div className="divide-y divide-[#FFFFFF]/10 border-t border-b border-[#FFFFFF]/10">
                    {project.wireframeNotes.map((note, idx) => (
                      <div key={note} className="py-4 flex gap-4 items-start">
                        <span className="font-mono text-xs text-[#B8FF34] shrink-0 pt-0.5">
                          0{idx + 1}
                        </span>
                        <p className="font-body text-sm sm:text-base text-[#FFFFFF]/85 leading-relaxed">
                          {note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'hifi' && (
            <motion.div
              key="tab-hifi"
              initial={prefersReducedMotion ? false : { opacity: 0.001, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#B8FF34]">
                  HIGH-FIDELITY DESIGN SYSTEM &amp; VISUAL SPECS
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFFFFF]/60">
                  {hifiSpec.typography}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/55 mb-3">
                      Color System Tokens
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {hifiSpec.palette.map((swatch) => (
                        <div
                          key={swatch.name}
                          className="border border-[#FFFFFF]/20 rounded-[4px] overflow-hidden bg-[#000000]"
                        >
                          <div
                            className="h-16 w-full flex items-end p-2 font-mono text-[10px] font-semibold"
                            style={{
                              backgroundColor: swatch.hex,
                              color: swatch.lightText ? '#FFFFFF' : '#000000',
                            }}
                          >
                            {swatch.hex}
                          </div>
                          <div className="px-2.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#FFFFFF]/80">
                            {swatch.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/55 mb-3">
                      Design Tools &amp; Deliverables
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1.5 rounded-[3px] bg-[#000000] border border-[#FFFFFF]/25 font-mono text-xs text-[#FFFFFF]/85"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 min-h-[260px] rounded-[4px] overflow-hidden border border-[#FFFFFF]/20">
                  <CaseStudyVisual type={project.visualType} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
