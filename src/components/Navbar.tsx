import React, {useEffect, useState} from 'react';
import {ChevronDown, Menu, Phone, X} from 'lucide-react';
import {BRAND_ASSETS, BUSINESS_INFO} from '../data/speirsData';
import {BorderlessCta} from './BorderlessCta';

export type PageRoute = '/' | '/services' | '/remodeling' | '/contact';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({currentRoute, onNavigate}) => {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'remodeling' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = currentRoute === '/';
  const isLightHeader = !isHome || scrolled || mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentRoute]);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-[#FAF8F2]/96 backdrop-blur-md border-b border-[#183B59]/10 text-[#183B59]'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-6 py-2.5 lg:py-3">
        {/* Zone 1: Noticeably Large Original Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label="Robert W. Speirs Plumbing, Inc. Home"
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#29B9C8]"
        >
          <span className="inline-block bg-white px-2.5 py-1.5 transition-all duration-300">
            <img
              src={BRAND_ASSETS.logoHighRes}
              alt="Robert W. Speirs Plumbing, Inc."
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-11 sm:h-12 lg:h-14' : 'h-12 sm:h-16 lg:h-20'
              }`}
              referrerPolicy="no-referrer"
            />
          </span>
        </a>

        {/* Zone 2: Desktop Navigation with Seamless Hover Dropdown Bridges */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] font-semibold tracking-[0.06em]"
        >
          <a
            href="/"
            data-active={currentRoute === '/'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="nav-link-line whitespace-nowrap shrink-0 py-2 transition-colors hover:opacity-80"
          >
            HOME
          </a>

          {/* Plumbing Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown((cur) => (cur === 'services' ? null : cur))}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() => handleLinkClick('/services')}
              onFocus={() => setOpenDropdown('services')}
              data-active={currentRoute === '/services'}
              className="nav-link-line inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 bg-transparent border-0 cursor-pointer text-inherit font-semibold tracking-[0.06em]"
            >
              <span>PLUMBING SERVICES</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              /* pt-3 provides a continuous hover bridge with no empty pointer gap */
              <div className="absolute left-0 top-full pt-3 w-64 z-50">
                <div className="bg-[#FAF8F2] text-[#183B59] border-t-2 border-[#246DB0] py-3 px-5 shadow-lg">
                  <a
                    href="/services#residential"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/services', 'residential');
                    }}
                    className="block py-2 text-sm font-medium text-[#2D3C49] hover:text-[#246DB0] transition-colors"
                  >
                    Residential Plumbing
                  </a>
                  <a
                    href="/services#commercial"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/services', 'commercial');
                    }}
                    className="block py-2 text-sm font-medium text-[#2D3C49] hover:text-[#246DB0] transition-colors"
                  >
                    Commercial Plumbing
                  </a>
                  <a
                    href="/services#repairs"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/services', 'repairs');
                    }}
                    className="block py-2 text-sm font-medium text-[#2D3C49] hover:text-[#246DB0] transition-colors"
                  >
                    Plumbing Repairs &amp; 24/7 Service
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Remodeling Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('remodeling')}
            onMouseLeave={() => setOpenDropdown((cur) => (cur === 'remodeling' ? null : cur))}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'remodeling'}
              onClick={() => handleLinkClick('/remodeling')}
              onFocus={() => setOpenDropdown('remodeling')}
              data-active={currentRoute === '/remodeling'}
              className="nav-link-line inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 bg-transparent border-0 cursor-pointer text-inherit font-semibold tracking-[0.06em]"
            >
              <span>REMODELING</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'remodeling' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'remodeling' && (
              <div className="absolute left-0 top-full pt-3 w-64 z-50">
                <div className="bg-[#FAF8F2] text-[#183B59] border-t-2 border-[#246DB0] py-3 px-5 shadow-lg">
                  <a
                    href="/remodeling#remodels"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/remodeling', 'remodels');
                    }}
                    className="block py-2 text-sm font-medium text-[#2D3C49] hover:text-[#246DB0] transition-colors"
                  >
                    Plumbing Remodels
                  </a>
                  <a
                    href="/remodeling#new-construction"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/remodeling', 'new-construction');
                    }}
                    className="block py-2 text-sm font-medium text-[#2D3C49] hover:text-[#246DB0] transition-colors"
                  >
                    New Construction Plumbing
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/contact#our-work"
            data-active={currentRoute === '/contact'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact', 'our-work');
            }}
            className="nav-link-line whitespace-nowrap shrink-0 py-2 transition-colors hover:opacity-80"
          >
            OUR WORK
          </a>

          <a
            href="/contact#quote-form"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact', 'quote-form');
            }}
            className="nav-link-line whitespace-nowrap shrink-0 py-2 transition-colors hover:opacity-80"
          >
            CONTACT
          </a>
        </nav>

        {/* Zone 3: Borderless Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:block">
            <BorderlessCta
              label="REQUEST A QUOTE"
              onClick={() => handleLinkClick('/contact', 'quote-form')}
              tone={isLightHeader ? 'navy' : 'white'}
              size="sm"
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 bg-transparent border-0 cursor-pointer text-inherit min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F2] text-[#183B59] border-t border-[#183B59]/10 px-6 py-6 space-y-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3 text-base font-semibold">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="py-1.5 border-b border-[#183B59]/10"
            >
              HOME
            </a>
            <div className="py-1.5 border-b border-[#183B59]/10 space-y-2">
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/services');
                }}
                className="block"
              >
                PLUMBING SERVICES
              </a>
              <div className="pl-4 space-y-1.5 text-sm font-medium text-[#2D3C49]">
                <a
                  href="/services#residential"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/services', 'residential');
                  }}
                  className="block py-1"
                >
                  Residential Plumbing
                </a>
                <a
                  href="/services#commercial"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/services', 'commercial');
                  }}
                  className="block py-1"
                >
                  Commercial Plumbing
                </a>
                <a
                  href="/services#repairs"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/services', 'repairs');
                  }}
                  className="block py-1"
                >
                  Plumbing Repairs
                </a>
              </div>
            </div>

            <div className="py-1.5 border-b border-[#183B59]/10 space-y-2">
              <a
                href="/remodeling"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/remodeling');
                }}
                className="block"
              >
                REMODELING &amp; NEW CONSTRUCTION
              </a>
              <div className="pl-4 space-y-1.5 text-sm font-medium text-[#2D3C49]">
                <a
                  href="/remodeling#remodels"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/remodeling', 'remodels');
                  }}
                  className="block py-1"
                >
                  Plumbing Remodels
                </a>
                <a
                  href="/remodeling#new-construction"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/remodeling', 'new-construction');
                  }}
                  className="block py-1"
                >
                  New Construction Plumbing
                </a>
              </div>
            </div>

            <a
              href="/contact#our-work"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact', 'our-work');
              }}
              className="py-1.5 border-b border-[#183B59]/10"
            >
              OUR WORK
            </a>

            <a
              href="/contact#quote-form"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact', 'quote-form');
              }}
              className="py-1.5"
            >
              CONTACT
            </a>
          </nav>

          <div className="pt-2 flex flex-col gap-4">
            <BorderlessCta
              label="REQUEST A PLUMBING QUOTE"
              onClick={() => handleLinkClick('/contact', 'quote-form')}
              tone="royal"
              size="md"
            />
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#183B59]"
            >
              <Phone className="w-4 h-4 text-[#246DB0]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay} · 24/7 Emergency Service</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
