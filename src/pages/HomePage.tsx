import React, {useRef} from 'react';
import {BorderlessCta} from '../components/BorderlessCta';
import type {PageRoute} from '../components/Navbar';
import {BRAND_ASSETS, BUSINESS_INFO} from '../data/speirsData';
import {useGsapPageAnimations} from '../utils/useGsapReveal';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const SEQUENCE_ITEMS = [
  {
    src: '/assets/images/speirs-plumbing/Plumbing%20Repairs/sewer-excavation-repair-crew.jpg',
    tag: 'PLUMBING REPAIRS',
    title: 'Sewer Lateral Excavation & Pipe Replacement',
  },
  {
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/primary-bath-soaking-tub-dual-shower.jpg',
    tag: 'PLUMBING REMODELS',
    title: 'Primary Bath Soaking Tub & Dual Showers',
  },
  {
    src: '/assets/images/speirs-plumbing/New%20Construction/foundation-underground-dwv-crew.jpg',
    tag: 'NEW CONSTRUCTION',
    title: 'Foundation Underground DWV Rough-In',
  },
  {
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/powder-room-blue-trough-sink.jpg',
    tag: 'CUSTOM FIXTURES',
    title: 'Wall-Mounted Trough Basin & Concealed Supply',
  },
  {
    src: '/assets/images/speirs-plumbing/New%20Construction/framing-dwv-stack-leveling.jpg',
    tag: 'FINISH PRECISION',
    title: 'Plumb Vertical DWV Stack Alignment',
  },
];

export const HomePage: React.FC<HomePageProps> = ({onNavigate}) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, []);

  return (
    <div ref={pageRef}>
      {/* SECTION 1: FULL-WIDTH UNTINTED CINEMATIC HERO */}
      <section className="relative w-full min-h-[94vh] lg:min-h-screen overflow-hidden flex flex-col justify-start">
        {/* Raw natural photograph: ZERO overlay, ZERO tint, ZERO gradient, ZERO CSS filter */}
        <img
          data-hero-parallax
          src={BRAND_ASSETS.heroFleetMountains}
          alt="Robert W. Speirs Plumbing service truck parked at a Northern Utah construction site in front of the Wasatch mountains"
          className="absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-[52%_68%] pointer-events-none select-none"
          referrerPolicy="no-referrer"
        />

        {/* Editorial typography positioned cleanly in the natural blue Utah sky zone */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16 pt-28 sm:pt-36 lg:pt-44 pb-16">
          <div className="max-w-3xl">
            <p
              data-hero-animate
              className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-white mb-4"
              style={{textShadow: '0 1px 10px rgba(24,59,89,0.28)'}}
            >
              {BUSINESS_INFO.legalName} · Est. {BUSINESS_INFO.foundedYear} · {BUSINESS_INFO.serviceArea}
            </p>
            <h1
              data-hero-animate
              className="font-extrabold text-white tracking-tight leading-[0.98] text-[clamp(2.5rem,5.4vw,4.75rem)]"
              style={{textShadow: '0 2px 16px rgba(24,59,89,0.3)'}}
            >
              FAMILY OWNED.
              <br />
              BUILT ON TRUST.
            </h1>
            <p
              data-hero-animate
              className="mt-5 text-base sm:text-lg font-medium text-white max-w-xl leading-relaxed"
              style={{textShadow: '0 1px 12px rgba(24,59,89,0.35)'}}
            >
              Robert W. Speirs Plumbing, Inc. provides residential and commercial plumbing
              services, repairs, remodels and new construction solutions.
            </p>
            <div
              data-hero-animate
              className="mt-8 flex flex-wrap items-center gap-8 sm:gap-10"
            >
              <BorderlessCta
                label="REQUEST A QUOTE"
                onClick={() => onNavigate('/contact', 'quote-form')}
                tone="white"
                size="md"
              />
              <BorderlessCta
                label="EXPLORE OUR WORK"
                onClick={() => onNavigate('/contact', 'our-work')}
                tone="white"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FAMILY-OWNED BRAND INTRODUCTION (SINCE 1961) */}
      <section className="bg-[#FAF8F2] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div data-reveal className="lg:col-span-5">
              <div className="overflow-hidden">
                <img
                  src={BRAND_ASSETS.founderPortrait}
                  alt="Founder Robert W. Speirs"
                  className="w-full h-[460px] sm:h-[560px] object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mt-4 text-xs font-semibold tracking-[0.08em] uppercase text-[#2D3C49]/75">
                {BUSINESS_INFO.founder} · Founder, {BUSINESS_INFO.legalName} (Est.{' '}
                {BUSINESS_INFO.foundedYear})
              </p>
            </div>

            <div data-reveal className="lg:col-span-7 space-y-6 lg:pl-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
                Family-Owned Heritage · Kaysville, Utah
              </p>
              <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold text-[#183B59] leading-[1.05] tracking-tight">
                Quality plumbing. Work you can count on since 1961.
              </h2>
              <p className="text-base sm:text-lg text-[#2D3C49] leading-relaxed max-w-2xl">
                Founded by Robert W. Speirs in 1961, our company has grown from one plumber&apos;s
                commitment to honest workmanship into a multi-generational operation serving homes
                and commercial projects throughout Kaysville and Northern Utah.
              </p>
              <p className="text-base text-[#2D3C49]/90 leading-relaxed max-w-2xl">
                We operate out of a fully stocked warehouse at {BUSINESS_INFO.streetAddress} in
                Kaysville with a large workforce of licensed and insured plumbers and a fleet of
                well-stocked trucks—equipped for everything from emergency residential service to
                multi-story commercial construction.
              </p>

              <div className="pt-4 border-t border-[#183B59]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-display text-3xl font-extrabold text-[#183B59] tabular-nums">
                    1961
                  </p>
                  <p className="mt-1 text-sm text-[#2D3C49]/80">Founded in Northern Utah</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold text-[#183B59]">
                    24/7
                  </p>
                  <p className="mt-1 text-sm text-[#2D3C49]/80">Emergency Service Dispatch</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold text-[#183B59]">
                    Full Fleet
                  </p>
                  <p className="mt-1 text-sm text-[#2D3C49]/80">Stocked Kaysville Warehouse</p>
                </div>
              </div>

              <div className="pt-4">
                <BorderlessCta
                  label="ABOUT SPEIRS PLUMBING"
                  onClick={() => onNavigate('/contact', 'about')}
                  tone="royal"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: RESIDENTIAL PLUMBING & HYDRONIC SYSTEMS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C48657]">
                Residential Plumbing
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
                Precision home systems built for Utah winters and modern living.
              </h2>
              <p className="text-base text-[#2D3C49] leading-relaxed">
                From everyday fixture repairs, drain cleaning, and pressure reducing valves to
                copper-piped hydronic boiler rooms and driveway snowmelt systems, our residential
                plumbers protect your home with durable, code-compliant craftsmanship.
              </p>
              <ul className="space-y-3 pt-2 border-t border-[#183B59]/12 text-sm sm:text-base text-[#2D3C49]">
                <li className="flex justify-between py-2 border-b border-[#183B59]/10">
                  <span className="font-medium text-[#183B59]">
                    Water Heaters &amp; Tankless Units
                  </span>
                  <span className="text-[#246DB0] font-semibold">Repair &amp; Install</span>
                </li>
                <li className="flex justify-between py-2 border-b border-[#183B59]/10">
                  <span className="font-medium text-[#183B59]">
                    Radiant Heat &amp; Driveway Snowmelt
                  </span>
                  <span className="text-[#246DB0] font-semibold">Hydronic PEX</span>
                </li>
                <li className="flex justify-between py-2 border-b border-[#183B59]/10">
                  <span className="font-medium text-[#183B59]">
                    Drain Jetting, Camera &amp; Leak Detection
                  </span>
                  <span className="text-[#246DB0] font-semibold">Diagnostics</span>
                </li>
              </ul>
              <div className="pt-2">
                <BorderlessCta
                  label="RESIDENTIAL PLUMBING"
                  onClick={() => onNavigate('/services', 'residential')}
                  tone="navy"
                  size="md"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div data-reveal className="sm:col-span-7">
                <img
                  src="/assets/images/speirs-plumbing/Residential%20Plumbing/hydronic-boiler-indirect-water-heater.jpg"
                  alt="Copper manifold piping, Weil-McLain boiler, and IBC indirect water heater installed by Speirs Plumbing"
                  className="w-full h-[460px] sm:h-[580px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-3 text-xs text-[#2D3C49]/80">
                  Custom copper manifold, boiler, and indirect domestic water heater installation.
                </p>
              </div>
              <div data-reveal className="sm:col-span-5 sm:mt-16">
                <img
                  src="/assets/images/speirs-plumbing/Residential%20Plumbing/radiant-driveway-snowmelt-loops.jpg"
                  alt="Hydronic driveway snowmelt PEX tubing loops laid out before concrete pour"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-3 text-xs text-[#2D3C49]/80">
                  Hydronic driveway snowmelt PEX tubing layout for residential winter protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: COMMERCIAL PLUMBING PRESENTATION */}
      <section className="bg-[#EAF4F9] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-reveal className="lg:col-span-7 grid grid-cols-12 gap-5 items-end">
              <div className="col-span-7">
                <img
                  src="/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-multi-story-crane-site.jpg"
                  alt="Multi-story commercial construction site plumbed by Robert W. Speirs Plumbing"
                  className="w-full h-[400px] sm:h-[520px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="col-span-5">
                <img
                  src="/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-febco-rpz-backflow.jpg"
                  alt="Commercial Febco RPZ backflow preventer assembly on copper supply risers"
                  className="w-full h-[300px] sm:h-[380px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div data-reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
                Commercial Plumbing
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
                Responsive commercial service and multi-story jobsite execution.
              </h2>
              <p className="text-base text-[#2D3C49] leading-relaxed">
                Whether coordinating underground and overhead piping on active multi-story
                commercial builds or responding rapidly when a commercial fixture, drain, or supply
                line needs repair, our crews keep your operation running with minimal downtime.
              </p>
              <div className="pt-2 flex flex-wrap gap-8">
                <BorderlessCta
                  label="COMMERCIAL PLUMBING"
                  onClick={() => onNavigate('/services', 'commercial')}
                  tone="navy"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: HORIZONTAL PROJECT IMAGE SEQUENCE (REPAIRS, REMODELS & NEW CONSTRUCTION) */}
      <section data-horizontal-wrap className="bg-[#183B59] text-white py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div data-reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#29B9C8]">
              Across Every Phase of Plumbing
            </p>
            <h2 className="text-[clamp(2rem,3.5vw,3.15rem)] font-extrabold leading-[1.05] tracking-tight">
              Repairs, architectural remodels &amp; new construction.
            </h2>
          </div>
          <div data-reveal>
            <BorderlessCta
              label="EXPLORE REMODELING & NEW BUILDS"
              onClick={() => onNavigate('/remodeling')}
              tone="white"
              size="md"
            />
          </div>
        </div>

        <div
          data-horizontal-track
          className="flex gap-6 lg:gap-8 px-6 sm:px-10 lg:px-16 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0"
        >
          {SEQUENCE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="shrink-0 w-[82vw] sm:w-[46vw] lg:w-[34vw] group"
            >
              <div className="overflow-hidden h-[320px] sm:h-[390px]">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-4">
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#29B9C8]">
                  {item.tag}
                </p>
                <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE SPEIRS PLUMBING (OPEN EDITORIAL GRID — ZERO CARDS) */}
      <section className="bg-[#EEF1F3] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div data-reveal className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
              Our Core Principles
            </p>
            <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
              Honest and fair service—guided by four enduring values.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {BUSINESS_INFO.coreValues.map((val, idx) => (
              <div
                key={val.title}
                data-reveal
                className="pt-6 border-t-2 border-[#183B59]/20 space-y-3"
              >
                <p className="font-display text-sm font-extrabold text-[#C48657] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="text-2xl font-bold text-[#183B59]">{val.title}</h3>
                <p className="text-sm sm:text-base text-[#2D3C49] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: QUOTATION CTA & KAYSVILLE FACILITY */}
      <section className="bg-[#FAF8F2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 min-h-[360px] lg:min-h-[520px]">
            <img
              src={BRAND_ASSETS.warehouseMountains}
              alt="Robert W. Speirs Plumbing warehouse bays and fleet trucks in Kaysville, Utah"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div
            data-reveal
            className="lg:col-span-5 px-6 sm:px-12 lg:px-16 py-16 lg:py-24 flex flex-col justify-center space-y-6"
          >
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
              Ready When You Need Us
            </p>
            <h2 className="text-[clamp(2rem,3.2vw,2.85rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
              Schedule a plumbing service, remodel consultation, or project bid.
            </h2>
            <p className="text-base text-[#2D3C49] leading-relaxed">
              Call our Kaysville office directly at{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-bold text-[#183B59] underline decoration-[#29B9C8] underline-offset-4"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{' '}
              for 24/7 emergency plumbing response, or submit your project details online.
            </p>
            <div className="pt-2 flex flex-wrap gap-8">
              <BorderlessCta
                label="REQUEST A PLUMBING QUOTE"
                onClick={() => onNavigate('/contact', 'quote-form')}
                tone="navy"
                size="md"
              />
              <BorderlessCta
                label="CALL 801-546-0522"
                href={BUSINESS_INFO.phoneHref}
                tone="royal"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
