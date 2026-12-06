import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Phone } from 'lucide-react';
import { CENTRE_INFO, DIAGNOSTIC_SERVICES } from '../data/diagnosticsData';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string, prefillService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNav = (path: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(path);
  };

  const isServiceActive = currentPath.startsWith('/services/');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E3E0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="font-display text-lg md:text-xl font-bold tracking-tight text-[#0B060D] whitespace-nowrap shrink-0 flex items-center gap-2.5"
        >
          <span
            className="inline-block w-2.5 h-2.5 bg-[#F44708] shrink-0"
            aria-hidden="true"
          />
          <span>{CENTRE_INFO.name}</span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#5D5557]"
        >
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isServiceActive || servicesOpen
                  ? 'text-[#0B060D]'
                  : 'text-[#5D5557] hover:text-[#0B060D]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#F44708]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-[340px] bg-white border border-[#E8E3E0] shadow-xl p-4 z-50">
                <div className="flex flex-col divide-y divide-[#F0ECE9]">
                  {DIAGNOSTIC_SERVICES.slice(0, 5).map((service) => (
                    <a
                      key={service.slug}
                      href={service.route}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(service.route);
                      }}
                      className="group py-2.5 flex items-center justify-between gap-4 text-left hover:text-[#F44708] transition-colors"
                    >
                      <div>
                        <span className="text-[11px] font-medium text-[#5D5557] tabular-nums mr-2">
                          {service.index}.
                        </span>
                        <span className="text-sm font-semibold text-[#0B060D] group-hover:text-[#F44708] transition-colors">
                          {service.title}
                        </span>
                        <p className="text-xs text-[#5D5557] mt-0.5 pl-6">{service.categoryLabel}</p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#5D5557] group-hover:text-[#F44708] group-hover:translate-x-0.5 transition-transform shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
                <div className="pt-3 mt-2 border-t border-[#E8E3E0] flex items-center justify-between text-xs">
                  <a
                    href="/test-preparation"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/test-preparation');
                    }}
                    className="font-medium text-[#0B060D] hover:text-[#F44708] transition-colors whitespace-nowrap"
                  >
                    Test Preparation Guide
                  </a>
                  <a
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/about');
                    }}
                    className="font-medium text-[#5D5557] hover:text-[#0B060D] transition-colors whitespace-nowrap"
                  >
                    About Centre
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/health-packages"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/health-packages');
            }}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentPath === '/health-packages'
                ? 'border-[#F44708] text-[#0B060D]'
                : 'border-transparent hover:border-[#0B060D]/30 hover:text-[#0B060D]'
            }`}
          >
            Health Packages
          </a>

          <a
            href="/departments"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/departments');
            }}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentPath === '/departments' || currentPath === '/doctor-consultation'
                ? 'border-[#F44708] text-[#0B060D]'
                : 'border-transparent hover:border-[#0B060D]/30 hover:text-[#0B060D]'
            }`}
          >
            Departments
          </a>

          <a
            href="/patient-information"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/patient-information');
            }}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentPath === '/patient-information' ||
              currentPath === '/test-preparation' ||
              currentPath === '/faqs' ||
              currentPath === '/articles'
                ? 'border-[#F44708] text-[#0B060D]'
                : 'border-transparent hover:border-[#0B060D]/30 hover:text-[#0B060D]'
            }`}
          >
            Patient Info
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentPath === '/contact'
                ? 'border-[#F44708] text-[#0B060D]'
                : 'border-transparent hover:border-[#0B060D]/30 hover:text-[#0B060D]'
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA button (Desktop) + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/book-appointment')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#F44708] hover:bg-[#D63C04] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#E8E3E0] text-[#0B060D] hover:bg-[#FAF8F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E8E3E0] max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-5 py-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#5D5557] mb-3">Diagnostic Services</p>
              <div className="grid grid-cols-1 divide-y divide-[#F0ECE9]">
                {DIAGNOSTIC_SERVICES.map((item) => (
                  <a
                    key={item.slug}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.route);
                    }}
                    className="py-3 flex items-center justify-between text-[15px] font-medium text-[#0B060D] hover:text-[#F44708]"
                  >
                    <span>
                      <span className="text-xs text-[#5D5557] tabular-nums mr-2">{item.index}.</span>
                      {item.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#5D5557]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E8E3E0]">
              <p className="text-xs font-semibold text-[#5D5557] mb-3">Explore & Patient Care</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-medium text-[#0B060D]">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About Us', path: '/about' },
                  { label: 'Doctor Consultation', path: '/doctor-consultation' },
                  { label: 'Patient Information', path: '/patient-information' },
                  { label: 'Test Preparation', path: '/test-preparation' },
                  { label: 'FAQs', path: '/faqs' },
                  { label: 'Health Articles', path: '/articles' },
                  { label: 'Contact Us', path: '/contact' },
                ].map((link) => (
                  <a
                    key={link.path}
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.path);
                    }}
                    className="py-1.5 hover:text-[#F44708] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8E3E0] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => handleNav('/book-appointment')}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#F44708] hover:bg-[#D63C04] transition-colors cursor-pointer"
              >
                Book an Appointment
              </button>
              <a
                href={CENTRE_INFO.phoneHref}
                className="w-full py-3 px-5 text-sm font-semibold text-[#0B060D] border border-[#0B060D] inline-flex items-center justify-center gap-2 hover:bg-[#FAF8F6] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
                <span>Call {CENTRE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
