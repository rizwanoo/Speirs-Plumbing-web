import React, {useRef} from 'react';
import {BorderlessCta} from '../components/BorderlessCta';
import type {PageRoute} from '../components/Navbar';
import {BUSINESS_INFO} from '../data/speirsData';
import {useGsapPageAnimations} from '../utils/useGsapReveal';

interface RemodelingPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const FINISH_TRIO = [
  {
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/floating-granite-vanity-wall-toilet.jpg',
    title: 'Wall-Hung Carrier & Floating Stone Vanity',
    subtitle: 'Concealed In-Wall Carrier · Wall-Mounted Bronze Trim',
  },
  {
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/quartz-vanity-brushed-brass-powder.jpg',
    title: 'Waterfall Quartz Vanity & Brushed Brass',
    subtitle: 'Powder Room Renovation · Precision Drain Alignment',
  },
  {
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/carved-stone-vessel-shiplap-bath.jpg',
    title: 'Carved Travertine Vessel & Shiplap Bath',
    subtitle: 'Wall-Mounted Spout · Custom Vanity Rough-In',
  },
];

export const RemodelingPage: React.FC<RemodelingPageProps> = ({onNavigate}) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, []);

  return (
    <div ref={pageRef} className="pt-24 sm:pt-28">
      {/* SPLIT EDITORIAL HERO */}
      <section className="bg-[#FAF8F2] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-hero-animate className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C48657]">
                Remodeling &amp; New Construction
              </p>
              <h1 className="text-[clamp(2.35rem,4.5vw,4rem)] font-extrabold text-[#183B59] leading-[1.02] tracking-tight">
                Crafted behind the walls. Refined in every room.
              </h1>
              <p className="text-base sm:text-lg text-[#2D3C49] leading-relaxed max-w-xl">
                Whether relocating supply and waste piping for a luxury bathroom renovation or
                plumbing a custom residence from footing groundwork to final trim,{' '}
                {BUSINESS_INFO.legalName} brings over six decades of precision to every stage.
              </p>
              <div className="pt-2 flex flex-wrap gap-8">
                <BorderlessCta
                  label="PLUMBING REMODELS"
                  href="#remodels"
                  onClick={() =>
                    document.getElementById('remodels')?.scrollIntoView({behavior: 'smooth'})
                  }
                  tone="navy"
                  size="sm"
                />
                <BorderlessCta
                  label="NEW CONSTRUCTION"
                  href="#new-construction"
                  onClick={() =>
                    document.getElementById('new-construction')?.scrollIntoView({behavior: 'smooth'})
                  }
                  tone="royal"
                  size="sm"
                />
              </div>
            </div>

            <div data-hero-animate className="lg:col-span-6">
              <img
                src="/assets/images/speirs-plumbing/Remodeling%20Projects/walk-in-steam-shower-marble-bench.jpg"
                alt="Custom frameless glass walk-in shower with marble bench, rain showerhead, and handheld wand"
                className="w-full h-[460px] sm:h-[580px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PLUMBING REMODELS SHOWCASE */}
      <section id="remodels" className="bg-white py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div data-reveal className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
                Plumbing Remodels
              </p>
              <h2 className="text-[clamp(2rem,3.5vw,3.15rem)] font-extrabold text-[#183B59] leading-[1.05] tracking-tight">
                Kitchens, primary suites, wet bars, and architectural fixtures.
              </h2>
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-base text-[#2D3C49] leading-relaxed">
                Remodeling demands clean pipe relocation, exact rough-in depths for wall-mounted
                valves and concealed carriers, and careful finish trim on custom stone, concrete,
                and architectural cabinetry.
              </p>
            </div>
          </div>

          {/* Asymmetric 2-photo showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div data-reveal className="lg:col-span-6">
              <img
                src="/assets/images/speirs-plumbing/Remodeling%20Projects/custom-double-concrete-trough-vanity.jpg"
                alt="Custom double concrete trough vanity with dual brushed nickel faucets"
                className="w-full h-[480px] sm:h-[560px] object-cover"
                referrerPolicy="no-referrer"
              />
              <p className="mt-3 text-sm font-semibold text-[#183B59]">
                Double-Faucet Concrete Trough Vanity
              </p>
              <p className="mt-1 text-xs text-[#2D3C49]/80">
                Dual deck-mounted widespread valves calibrated to monolithic concrete basin
                geometry.
              </p>
            </div>

            <div data-reveal className="lg:col-span-6 lg:pl-6 space-y-8">
              <img
                src="/assets/images/speirs-plumbing/Remodeling%20Projects/modern-wet-bar-prep-sink.jpg"
                alt="Modern white oak wet bar with stainless undermount prep sink and gooseneck faucet"
                className="w-full h-[360px] sm:h-[420px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-[#183B59]">
                  Kitchens, Wet Bars &amp; Utility Spaces
                </h3>
                <p className="text-base text-[#2D3C49] leading-relaxed">
                  From primary kitchen islands and pot fillers to lower-level white oak wet bars,
                  our remodel plumbers coordinate seamlessly with designers, cabinetmakers, and tile
                  setters.
                </p>
                <div className="pt-2">
                  <BorderlessCta
                    label="PLAN YOUR REMODEL"
                    onClick={() => onNavigate('/contact', 'quote-form')}
                    tone="royal"
                    size="md"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Open 3-Photo Architectural Finish Sequence (NO card borders/boxes) */}
          <div className="pt-8 border-t border-[#183B59]/12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {FINISH_TRIO.map((item) => (
              <div key={item.title} data-reveal className="space-y-3">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="pt-1">
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#C48657]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#183B59]">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW CONSTRUCTION PLUMBING SECTION */}
      <section id="new-construction" className="bg-[#EAF4F9] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div data-reveal className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
                New Construction Plumbing
              </p>
              <h2 className="text-[clamp(2rem,3.5vw,3.15rem)] font-extrabold text-[#183B59] leading-[1.05] tracking-tight">
                From footing trenchwork and rebar slabs to final fixture trim.
              </h2>
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-base text-[#2D3C49] leading-relaxed">
                Our journeyman and master plumbers read full architectural plans, specifications, and
                submittals—delivering code-compliant underground DWV, top-out supply, radiant
                heating, and final finish plumbing on residential and commercial builds.
              </p>
            </div>
          </div>

          {/* 4-Stage Split Storytelling Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div data-reveal className="lg:col-span-6 space-y-4">
              <img
                src="/assets/images/speirs-plumbing/New%20Construction/rebar-slab-underground-roughin.jpg"
                alt="Speirs Plumbing craftsman working inside structural slab rebar mat on PVC DWV lines"
                className="w-full h-[460px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="pt-1 space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#246DB0]">
                  01 · Sub-Slab &amp; Foundation Groundwork
                </p>
                <h3 className="text-xl font-bold text-[#183B59]">
                  Grade-verified underground waste &amp; venting
                </h3>
                <p className="text-sm sm:text-base text-[#2D3C49] leading-relaxed">
                  Exact slope, stub-out placement, and pressure-tested DWV runs laid prior to
                  structural slab pours.
                </p>
              </div>
            </div>

            <div data-reveal className="lg:col-span-6 lg:mt-16 space-y-4">
              <img
                src="/assets/images/speirs-plumbing/New%20Construction/hillside-custom-home-roughin.jpg"
                alt="Hillside custom home foundation with complete underground plumbing rough-in"
                className="w-full h-[460px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="pt-1 space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#246DB0]">
                  02 · Custom Residence Rough-In
                </p>
                <h3 className="text-xl font-bold text-[#183B59]">
                  Complex hillside and multi-wing layouts
                </h3>
                <p className="text-sm sm:text-base text-[#2D3C49] leading-relaxed">
                  Coordinated elevation drainage and water main routing tailored to Northern Utah
                  bench and mountain homes.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4">
            <div data-reveal className="lg:col-span-5 space-y-4">
              <img
                src="/assets/images/speirs-plumbing/Worksite%20Photography/winter-radiant-foam-layout.jpg"
                alt="Technician measuring PEX radiant heating tubing loops over slab insulation in winter"
                className="w-full h-[440px] object-cover"
                referrerPolicy="no-referrer"
              />
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#C48657]">
                03 · Radiant Floor &amp; Snowmelt Integration
              </p>
              <h3 className="text-xl font-bold text-[#183B59]">
                Measured PEX hydronic loops over insulated slabs
              </h3>
            </div>

            <div data-reveal className="lg:col-span-7 space-y-4">
              <img
                src="/assets/images/speirs-plumbing/Residential%20Plumbing/radiant-entryway-snowmelt-manifold.jpg"
                alt="Brick home entryway with snowmelt distribution box and PEX loops"
                className="w-full h-[440px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#C48657]">
                    04 · Exterior Manifold &amp; Final Trim
                  </p>
                  <h3 className="text-xl font-bold text-[#183B59]">
                    Turnkey mechanical commissioning &amp; fixture finish
                  </h3>
                </div>
                <BorderlessCta
                  label="REQUEST CONSTRUCTION BID"
                  onClick={() => onNavigate('/contact', 'quote-form')}
                  tone="navy"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
