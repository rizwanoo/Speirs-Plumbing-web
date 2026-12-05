import React from 'react';
import {Instagram, MapPin, Phone} from 'lucide-react';
import {BRAND_ASSETS, BUSINESS_INFO} from '../data/speirsData';
import {BorderlessCta} from './BorderlessCta';
import type {PageRoute} from './Navbar';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  return (
    <footer className="bg-[#183B59] text-white">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-14 border-b border-white/15">
          {/* Brand Column with Prominent Original Logo */}
          <div className="md:col-span-5 space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block bg-white p-3"
              aria-label="Robert W. Speirs Plumbing, Inc."
            >
              <img
                src={BRAND_ASSETS.logoHighRes}
                alt="Robert W. Speirs Plumbing, Inc. Official Logo"
                className="h-24 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-sm sm:text-base text-[#EAF4F9]/85 max-w-md leading-relaxed">
              Family-owned residential and commercial plumbing contractor serving Kaysville and
              Northern Utah since {BUSINESS_INFO.foundedYear}. Honest work, licensed craftsmen, and
              a fully stocked warehouse and fleet.
            </p>
            <div className="pt-1">
              <BorderlessCta
                label="CALL SPEIRS PLUMBING"
                href={BUSINESS_INFO.phoneHref}
                tone="white"
                size="md"
              />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#29B9C8]">
              Explore
            </h3>
            <ul className="space-y-3 text-sm font-medium text-[#EAF4F9]/90">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/services#residential"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services', 'residential');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Residential Plumbing
                </a>
              </li>
              <li>
                <a
                  href="/services#commercial"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services', 'commercial');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Commercial Plumbing
                </a>
              </li>
              <li>
                <a
                  href="/remodeling#remodels"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/remodeling', 'remodels');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Plumbing Remodels
                </a>
              </li>
              <li>
                <a
                  href="/remodeling#new-construction"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/remodeling', 'new-construction');
                  }}
                  className="hover:text-white transition-colors"
                >
                  New Construction
                </a>
              </li>
              <li>
                <a
                  href="/contact#our-work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact', 'our-work');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Our Work &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="md:col-span-4 space-y-5">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#29B9C8]">
              Kaysville Office
            </h3>
            <div className="space-y-3 text-sm text-[#EAF4F9]/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C48657] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{BUSINESS_INFO.legalName}</p>
                  <p>{BUSINESS_INFO.streetAddress}</p>
                  <p>{BUSINESS_INFO.cityStateZip}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#29B9C8] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white hover:text-[#29B9C8] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#C48657] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#29B9C8] transition-colors"
                >
                  {BUSINESS_INFO.instagramHandle} on Instagram
                </a>
              </div>
            </div>

            <div className="pt-2 space-y-1.5 text-xs text-[#EAF4F9]/75">
              <p className="font-semibold uppercase tracking-[0.08em] text-[#EAF4F9]">
                Hours of Operation
              </p>
              {BUSINESS_INFO.hours.map((item) => (
                <div key={item.day} className="flex justify-between gap-4 max-w-xs">
                  <span>{item.day}</span>
                  <span className="tabular-nums text-white/90">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAF4F9]/70">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.legalName} · Serving Northern Utah
            Since {BUSINESS_INFO.foundedYear}
          </p>
          <p>Residential · Commercial · Repairs · Remodels · New Construction</p>
        </div>
      </div>
    </footer>
  );
};
