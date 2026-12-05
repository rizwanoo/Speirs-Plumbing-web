import React, {useRef} from 'react';
import {BorderlessCta} from '../components/BorderlessCta';
import type {PageRoute} from '../components/Navbar';
import {
  BRAND_ASSETS,
  BUSINESS_INFO,
  COMMERCIAL_CAPABILITIES,
  RESIDENTIAL_SERVICES,
} from '../data/speirsData';
import {useGsapPageAnimations} from '../utils/useGsapReveal';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({onNavigate}) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, []);

  return (
    <div ref={pageRef} className="pt-24 sm:pt-28">
      {/* EDITORIAL PAGE HEADER */}
      <section className="bg-[#EAF4F9] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div data-hero-animate className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
                Plumbing Services · {BUSINESS_INFO.serviceArea}
              </p>
              <h1 className="text-[clamp(2.35rem,4.5vw,4rem)] font-extrabold text-[#183B59] leading-[1.02] tracking-tight">
                Residential &amp; Commercial Plumbing Built to Last.
              </h1>
              <p className="text-base sm:text-lg text-[#2D3C49] max-w-2xl leading-relaxed">
                Licensed and insured plumbers operating from our stocked Kaysville warehouse—ready
                for everyday home repairs, hydronic heating, commercial rough-ins, and 24/7
                emergency calls.
              </p>
            </div>
            <div data-hero-animate className="lg:col-span-5 flex flex-wrap gap-8 lg:justify-end">
              <BorderlessCta
                label="RESIDENTIAL SERVICES"
                href="#residential"
                onClick={() =>
                  document.getElementById('residential')?.scrollIntoView({behavior: 'smooth'})
                }
                tone="navy"
                size="sm"
              />
              <BorderlessCta
                label="COMMERCIAL PLUMBING"
                href="#commercial"
                onClick={() =>
                  document.getElementById('commercial')?.scrollIntoView({behavior: 'smooth'})
                }
                tone="royal"
                size="sm"
              />
            </div>
          </div>

          <div data-hero-animate className="mt-12 overflow-hidden">
            <img
              src={BRAND_ASSETS.warehouseFleetDusk}
              alt="Robert W. Speirs Plumbing service trucks and crew preparing at the Kaysville facility"
              className="w-full h-[360px] sm:h-[480px] lg:h-[560px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* RESIDENTIAL PLUMBING SECTION */}
      <section id="residential" className="bg-[#FAF8F2] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 space-y-10">
              <div data-reveal className="space-y-4">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C48657]">
                  Residential Plumbing
                </p>
                <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
                  Complete home plumbing diagnosis, repair, and system upgrades.
                </h2>
                <p className="text-base text-[#2D3C49] leading-relaxed">
                  Our residential technicians troubleshoot and service all types of fixtures, water
                  heaters, supply lines, drain lines, radiant heating systems, and sewer lines with
                  transparent communication.
                </p>
              </div>

              <div className="divide-y divide-[#183B59]/15 border-t border-b border-[#183B59]/15">
                {RESIDENTIAL_SERVICES.map((service) => (
                  <div
                    key={service.number}
                    data-reveal
                    className="py-6 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-display text-sm font-extrabold text-[#246DB0] tabular-nums">
                      {service.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11 space-y-1.5">
                      <h3 className="text-xl font-bold text-[#183B59]">{service.title}</h3>
                      <p className="text-sm sm:text-base text-[#2D3C49]/90 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div data-reveal>
                <BorderlessCta
                  label="BOOK RESIDENTIAL SERVICE"
                  onClick={() => onNavigate('/contact', 'quote-form')}
                  tone="navy"
                  size="md"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div data-reveal>
                <img
                  src="/assets/images/speirs-plumbing/Residential%20Plumbing/htp-condensing-water-heater-copper.jpg"
                  alt="HTP high-efficiency condensing water heater with copper recirculation piping and Grundfos pump"
                  className="w-full h-[460px] sm:h-[560px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-3 text-xs text-[#2D3C49]/80">
                  High-efficiency water heater installation with copper recirculation lines and
                  expansion control.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div data-reveal>
                  <img
                    src="/assets/images/speirs-plumbing/Residential%20Plumbing/radiant-walkway-snowmelt-porch.jpg"
                    alt="Stone porch entry with radiant snowmelt PEX tubing installed"
                    className="w-full h-[260px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <p className="mt-2.5 text-xs text-[#2D3C49]/80">
                    Porch &amp; walkway hydronic snowmelt layout.
                  </p>
                </div>
                <div data-reveal>
                  <img
                    src="/assets/images/speirs-plumbing/Plumbing%20Repairs/in-wall-pex-valve-service.jpg"
                    alt="Speirs Plumbing technician expanding PEX supply tubing at a brass shower valve"
                    className="w-full h-[260px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <p className="mt-2.5 text-xs text-[#2D3C49]/80">
                    In-wall PEX supply &amp; mixing valve installation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMERCIAL PLUMBING SECTION */}
      <section id="commercial" className="bg-[#183B59] text-white py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div data-reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#29B9C8]">
                Commercial Plumbing
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.06] tracking-tight">
                Keeping Northern Utah commercial projects and businesses moving.
              </h2>
              <p className="text-base text-[#EAF4F9]/90 leading-relaxed">
                Our commercial plumbing division supports general contractors on multi-story
                structures and helps business owners resolve fixture, drain, sewer, and water
                supply issues quickly with minimal operational interruption.
              </p>

              <div className="pt-4 space-y-6">
                {COMMERCIAL_CAPABILITIES.map((cap) => (
                  <div key={cap.number} className="pt-5 border-t border-white/15 space-y-1.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-sm font-extrabold text-[#29B9C8] tabular-nums">
                        {cap.number}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white">{cap.title}</h3>
                    </div>
                    <p className="text-sm text-[#EAF4F9]/80 leading-relaxed pl-7">{cap.summary}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <BorderlessCta
                  label="DISCUSS COMMERCIAL PROJECT"
                  onClick={() => onNavigate('/contact', 'quote-form')}
                  tone="white"
                  size="md"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div data-reveal>
                <img
                  src="/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-concrete-podium-deck.jpg"
                  alt="Speirs Plumbing commercial crew working on multi-story concrete podium deck"
                  className="w-full h-[380px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-2.5 text-xs text-[#EAF4F9]/75">
                  Concrete podium deck DWV &amp; water rough-in.
                </p>
              </div>
              <div data-reveal className="sm:mt-12">
                <img
                  src="/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-subterranean-overhead-dwv.jpg"
                  alt="Overhead commercial PVC DWV piping inside concrete garage structure"
                  className="w-full h-[380px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-2.5 text-xs text-[#EAF4F9]/75">
                  Subterranean parking deck overhead piping.
                </p>
              </div>
              <div data-reveal>
                <img
                  src="/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-lavatory-fixture-staging.jpg"
                  alt="Rows of commercial wall-hung lavatories staged in the Kaysville warehouse"
                  className="w-full h-[360px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-2.5 text-xs text-[#EAF4F9]/75">
                  Commercial fixture staging at our Kaysville warehouse.
                </p>
              </div>
              <div data-reveal className="sm:mt-12">
                <img
                  src="/assets/images/speirs-plumbing/Worksite%20Photography/overhead-cpvc-commercial-roughin.jpg"
                  alt="Hard-hat technician installing overhead CPVC piping in commercial framing"
                  className="w-full h-[360px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-2.5 text-xs text-[#EAF4F9]/75">
                  Overhead commercial supply and fire-rated piping installation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLUMBING REPAIRS & 24/7 EMERGENCY SECTION */}
      <section id="repairs" className="bg-[#EEF1F3] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-reveal className="lg:col-span-6">
              <img
                src="/assets/images/speirs-plumbing/Worksite%20Photography/alpine-excavation-insulated-piping.jpg"
                alt="Speirs Plumbing crew excavating and installing insulated exterior piping in mountain terrain"
                className="w-full h-[420px] sm:h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div data-reveal className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C48657]">
                Plumbing Repairs &amp; {BUSINESS_INFO.emergencyNotice}
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
                Fast local response when leaks, sewer breaks, or sump pumps cannot wait.
              </h2>
              <p className="text-base text-[#2D3C49] leading-relaxed">
                Whether a basement sump pump stops during spring runoff, a sewer lateral suffers
                tree-root intrusion, or a pressurized supply line fails after hours, we dispatch
                directly with our own excavation equipment, sewer cameras, jetters, and stocked
                service vehicles.
              </p>
              <div className="pt-2 flex flex-wrap gap-8">
                <BorderlessCta
                  label={`CALL ${BUSINESS_INFO.phoneDisplay}`}
                  href={BUSINESS_INFO.phoneHref}
                  tone="navy"
                  size="md"
                />
                <BorderlessCta
                  label="REQUEST A REPAIR QUOTE"
                  onClick={() => onNavigate('/contact', 'quote-form')}
                  tone="royal"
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
