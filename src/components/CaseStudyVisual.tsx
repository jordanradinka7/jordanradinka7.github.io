import type { CaseStudyVisualType } from '../data/portfolioData';

interface CaseStudyVisualProps {
  type: CaseStudyVisualType;
}

export function CaseStudyVisual({ type }: CaseStudyVisualProps) {
  if (type === 'josal-customer') {
    return (
      <div className="h-full w-full bg-[#0D0D0D] p-5 sm:p-7 flex flex-col justify-between text-[#FFFFFF] select-none">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3 font-mono text-[10px] uppercase tracking-widest">
          <span>JOSAL CUSTOMER APP · IOS &amp; ANDROID</span>
          <span className="text-[#B8FF34]">11,000+ DOWNLOADS</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-4">
          <div className="border border-[#B8FF34]/50 bg-[#B8FF34]/10 p-3 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#B8FF34]">01</div>
            <div className="text-sm sm:text-base font-bold uppercase mt-1">Ride-Hailing</div>
          </div>
          <div className="border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 p-3 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#FFFFFF]/65">02</div>
            <div className="text-sm sm:text-base font-bold uppercase mt-1">Delivery</div>
          </div>
          <div className="border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 p-3 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#FFFFFF]/65">03</div>
            <div className="text-sm sm:text-base font-bold uppercase mt-1">Travel</div>
          </div>
          <div className="border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 p-3 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#FFFFFF]/65">04</div>
            <div className="text-sm sm:text-base font-bold uppercase mt-1">Food Order</div>
          </div>
        </div>
        <div className="bg-[#FFFFFF] text-[#000000] px-3 py-2 rounded-[3px] font-mono text-xs font-semibold flex justify-between">
          <span>UNIFIED BOOKING FLOW</span>
          <span>APP STORE &amp; PLAY STORE</span>
        </div>
      </div>
    );
  }

  if (type === 'josal-driver') {
    return (
      <div className="h-full w-full bg-[#111111] p-5 sm:p-7 flex flex-col justify-between text-[#FFFFFF] select-none">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3 font-mono text-[10px] uppercase tracking-widest">
          <span>JOSAL DRIVER APP · PARTNER OPERATIONS</span>
          <span className="bg-[#B8FF34] text-[#000000] px-2 py-0.5 rounded-[3px] font-semibold">
            10,000+ DRIVERS
          </span>
        </div>
        <div className="my-4 grid grid-cols-2 gap-3">
          <div className="border border-[#FFFFFF]/25 bg-[#000000] p-3.5 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#B8FF34]">ONBOARDING</div>
            <div className="text-base sm:text-lg font-bold uppercase mt-1">FAST ACTIVATION</div>
            <div className="mt-1.5 font-mono text-[10px] text-[#FFFFFF]/65">REDESIGNED USER FLOW</div>
          </div>
          <div className="border border-[#FFFFFF]/25 bg-[#000000] p-3.5 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#FFFFFF]/65">TRIP TOOLS</div>
            <div className="text-base sm:text-lg font-bold uppercase mt-1">NAV &amp; REPORTS</div>
            <div className="mt-1.5 font-mono text-[10px] text-[#FFFFFF]/65">ORDER ACCEPTANCE</div>
          </div>
        </div>
        <div className="border border-[#B8FF34]/50 bg-[#B8FF34]/10 px-3 py-2 rounded-[3px] font-mono text-xs flex justify-between">
          <span>DRIVER ONBOARDING &amp; TRIP MANAGEMENT</span>
          <span className="text-[#B8FF34]">USABILITY TESTED</span>
        </div>
      </div>
    );
  }

  if (type === 'josal-merchant') {
    return (
      <div className="h-full w-full bg-[#0C0C0C] p-5 sm:p-7 flex flex-col justify-between text-[#FFFFFF] select-none">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3 font-mono text-[10px] uppercase tracking-widest">
          <span>JOSAL MERCHANT APP · MSME PARTNERS</span>
          <span className="text-[#B8FF34]">UNIFIED SYSTEM</span>
        </div>
        <div className="my-4 space-y-2.5">
          <div className="border border-[#B8FF34]/50 bg-[#B8FF34]/10 p-3 flex items-center justify-between rounded-[3px]">
            <div>
              <div className="text-base sm:text-lg font-bold uppercase">Incoming Order Queue</div>
              <div className="font-mono text-[10px] text-[#FFFFFF]/70">
                Real-time MSME order acceptance
              </div>
            </div>
            <span className="bg-[#B8FF34] text-[#000000] px-2.5 py-1 rounded-[3px] font-mono text-[10px] font-semibold uppercase">
              ACTIVE
            </span>
          </div>
          <div className="border border-[#FFFFFF]/20 p-3 flex items-center justify-between rounded-[3px] bg-[#000000]">
            <div>
              <div className="text-base sm:text-lg font-bold uppercase">Catalog &amp; Store Status</div>
              <div className="font-mono text-[10px] text-[#FFFFFF]/65">
                Consistent 3-platform UI kit
              </div>
            </div>
            <span className="border border-[#FFFFFF]/40 px-2.5 py-1 rounded-[3px] font-mono text-[10px] uppercase">
              MSME
            </span>
          </div>
        </div>
        <div className="font-mono text-[10px] text-[#FFFFFF]/65 uppercase tracking-wider">
          DESIGN SYSTEM · HANDOFF READY
        </div>
      </div>
    );
  }

  if (type === 'josal-landing') {
    return (
      <div className="h-full w-full bg-[#0D0D0D] p-5 sm:p-7 flex flex-col justify-between text-[#FFFFFF] select-none">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3 font-mono text-[10px] uppercase tracking-widest">
          <span>JOSAL COMPANY PROFILE · WEB</span>
          <span className="text-[#B8FF34]">RESPONSIVE LAUNCH</span>
        </div>
        <div className="my-4 border border-[#FFFFFF]/25 bg-[#000000] p-4 rounded-[3px] space-y-2.5">
          <div className="font-mono text-[10px] text-[#B8FF34] uppercase">HERO / BRAND CREDIBILITY</div>
          <div className="text-lg sm:text-xl font-bold uppercase">PT. JOSAL OJEK EKSPRES</div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="h-8 border border-[#FFFFFF]/20 rounded-[2px] flex items-center justify-center font-mono text-[9px]">
              CUSTOMER
            </div>
            <div className="h-8 border border-[#FFFFFF]/20 rounded-[2px] flex items-center justify-center font-mono text-[9px]">
              DRIVER
            </div>
            <div className="h-8 border border-[#FFFFFF]/20 rounded-[2px] flex items-center justify-center font-mono text-[9px]">
              MERCHANT
            </div>
          </div>
        </div>
        <div className="bg-[#FFFFFF] text-[#000000] px-3 py-2 rounded-[3px] font-mono text-xs font-semibold flex justify-between">
          <span>DESKTOP · TABLET · MOBILE</span>
          <span>LIVE WEBSITE</span>
        </div>
      </div>
    );
  }

  if (type === 'healthcare') {
    return (
      <div className="h-full w-full bg-[#111111] p-5 sm:p-7 flex flex-col justify-between text-[#FFFFFF] select-none">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3 font-mono text-[10px] uppercase tracking-widest">
          <span>SKINCAREDOC · PWA</span>
          <span className="bg-[#B8FF34] text-[#000000] px-2 py-0.5 rounded-[3px] font-semibold">
            USER JOURNEY
          </span>
        </div>
        <div className="my-4 space-y-2.5">
          <div className="border border-[#FFFFFF]/25 p-3 flex items-center justify-between bg-[#000000] rounded-[3px]">
            <div>
              <div className="text-base sm:text-lg font-bold uppercase">Skin-Need Discovery</div>
              <div className="font-mono text-[10px] text-[#FFFFFF]/65">
                Aligned with Doctor &amp; Marketing
              </div>
            </div>
            <span className="bg-[#B8FF34] text-[#000000] px-2.5 py-1 rounded-[3px] font-mono text-[10px] font-semibold uppercase">
              PWA
            </span>
          </div>
          <div className="border border-[#FFFFFF]/20 p-3 flex items-center justify-between rounded-[3px]">
            <div>
              <div className="text-base sm:text-lg font-bold uppercase">Design System</div>
              <div className="font-mono text-[10px] text-[#FFFFFF]/65">
                Built from scratch to prototype
              </div>
            </div>
            <span className="border border-[#FFFFFF]/40 px-2.5 py-1 rounded-[3px] font-mono text-[10px] uppercase">
              PROTOTYPE
            </span>
          </div>
        </div>
        <div className="font-mono text-[10px] text-[#FFFFFF]/65 uppercase tracking-wider">
          EXPLORATION TO CHECKOUT FLOW
        </div>
      </div>
    );
  }

  if (type === 'fintech') {
    return (
      <div className="h-full w-full bg-[#0C0C0C] p-5 sm:p-7 flex flex-col justify-between text-[#FFFFFF] select-none">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3 font-mono text-[10px] uppercase tracking-widest">
          <span>TEKNOLOGI PUSTAKA · E-COMMERCE</span>
          <span className="text-[#B8FF34]">IA RESTRUCTURE</span>
        </div>
        <div className="my-4 grid grid-cols-2 gap-3">
          <div className="border border-[#FFFFFF]/25 bg-[#000000] p-3 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#FFFFFF]/60">DISCOVERY</div>
            <div className="text-lg sm:text-xl font-bold uppercase mt-1">BOOK CATEGORIES</div>
            <div className="mt-2 font-mono text-[10px] text-[#FFFFFF]/60">SIMPLIFIED SEARCH</div>
          </div>
          <div className="border border-[#B8FF34]/60 bg-[#B8FF34]/10 p-3 rounded-[3px]">
            <div className="font-mono text-[10px] text-[#B8FF34]">CONVERSION</div>
            <div className="text-lg sm:text-xl font-bold uppercase mt-1">CHECKOUT FLOW</div>
            <div className="mt-2 font-mono text-[10px] text-[#FFFFFF]/75">USABILITY TESTED</div>
          </div>
        </div>
        <div className="bg-[#FFFFFF] text-[#000000] px-3 py-2 rounded-[3px] font-mono text-xs font-semibold flex justify-between">
          <span>REUSABLE UI COMPONENTS</span>
          <span>FASTER HANDOFF</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#0D0D0D] p-5 sm:p-7 flex flex-col justify-between text-[#FFFFFF] select-none">
      <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3 font-mono text-[10px] uppercase tracking-widest">
        <span>ANDALAS MEDIA · WEB SUITE</span>
        <span className="text-[#B8FF34]">18+ CLIENTS</span>
      </div>
      <div className="grid grid-cols-4 gap-2 my-4">
        <div className="h-14 bg-[#000000] border border-[#FFFFFF]/30 p-1.5 flex items-end font-mono text-[9px] text-[#FFFFFF] rounded-[3px]">
          BLACK
        </div>
        <div className="h-14 bg-[#FFFFFF] border border-[#FFFFFF]/30 p-1.5 flex items-end font-mono text-[9px] text-[#000000] rounded-[3px]">
          WHITE
        </div>
        <div className="h-14 bg-[#B8FF34] border border-[#FFFFFF]/30 p-1.5 flex items-end font-mono text-[9px] text-[#000000] rounded-[3px]">
          LIME
        </div>
        <div className="h-14 bg-[#1F1F1F] border border-[#FFFFFF]/30 p-1.5 flex items-end font-mono text-[9px] text-[#FFFFFF] rounded-[3px]">
          SURFACE
        </div>
      </div>
      <div className="border-t border-[#FFFFFF]/20 pt-3 flex items-center justify-between font-mono text-xs">
        <span>MSME &amp; Government Websites</span>
        <span className="text-[#B8FF34]">Desktop · Tablet · Mobile</span>
      </div>
    </div>
  );
}
