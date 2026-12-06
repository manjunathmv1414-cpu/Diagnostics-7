import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, ArrowUpRight } from 'lucide-react';
import {
  CENTRE_INFO,
  DIAGNOSTIC_SERVICES,
  IMAGES,
  ServiceSlug,
} from '../data/diagnosticsData';
import { EditorialImage, ScanArcGraphic, ServiceMiniGlyph } from './Graphics';

interface HomeHeroProps {
  navigate: (path: string, prefillService?: string, prefillDate?: string) => void;
  onQuickEnquiry: (service: string, date: string) => void;
  scrollToEnquiry: (serviceLabel?: string) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  navigate,
  onQuickEnquiry,
  scrollToEnquiry,
}) => {
  const [heroService, setHeroService] = useState('Blood Labs');
  const [heroDate, setHeroDate] = useState('');
  const [activeDiscoverySlug, setActiveDiscoverySlug] = useState<ServiceSlug>('blood-labs');

  const activeDiscovery =
    DIAGNOSTIC_SERVICES.find((s) => s.slug === activeDiscoverySlug) || DIAGNOSTIC_SERVICES[0];
  const todayIso = new Date().toISOString().split('T')[0];

  const handleHeroQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickEnquiry(heroService, heroDate);
    const el = document.getElementById('appointment-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/book-appointment', heroService, heroDate);
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('quick-diagnostic-access');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 01: IMMERSIVE DIAGNOSTIC HERO */}
      <section className="relative bg-white border-b border-[#E8E3E0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Side */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6"
            >
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#5D5557] tracking-wide">
                  Clarity Begins with the Right Diagnosis
                </p>

                <h1 className="font-display font-bold tracking-tight text-[#0B060D] leading-[1.08] text-[clamp(2.25rem,4.1vw,3.75rem)] max-w-2xl">
                  Better Health Decisions Begin with{' '}
                  <span className="font-editorial italic font-semibold text-[#F44708]">
                    Better Diagnostics.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#5D5557] leading-relaxed max-w-xl">
                  Explore reliable diagnostic services, modern testing facilities, and convenient healthcare support designed around your needs.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToEnquiry()}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#F44708] hover:bg-[#D63C04] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book an Appointment</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToServices}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0B060D] border border-[#0B060D] hover:bg-[#0B060D] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Our Services</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E8E3E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-display text-sm font-semibold text-[#0B060D]">
                  Your Health. <span className="text-[#F44708]">Our Priority.</span>
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D5557] tabular-nums">
                  <span>Mon – Sat: 07:00 AM – 08:30 PM</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={CENTRE_INFO.phoneHref}
                    className="text-[#0B060D] font-medium hover:text-[#F44708] transition-colors"
                  >
                    {CENTRE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Asymmetric Visual Composition + Integrated Quick Enquiry Panel */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative flex flex-col justify-between"
            >
              <div className="relative bg-diagnostic-grid p-4 sm:p-6 border border-[#E8E3E0] bg-[#FAF8F6]">
                <ScanArcGraphic
                  className="hidden sm:block absolute -top-8 -right-8 w-44 h-44 pointer-events-none opacity-80"
                  tone="light"
                />

                <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end relative z-10">
                  <div className="col-span-12 sm:col-span-8">
                    <EditorialImage
                      src={IMAGES.heroSpecialist}
                      alt="Diagnostic specialist carefully reviewing high-resolution clinical imaging scans in a modern suite"
                      priority
                      containerClassName="aspect-[4/3] w-full border border-[#0B060D]/10"
                      className="w-full h-full object-cover object-center"
                      fallbackTitle="Diagnostic Imaging Review"
                    />
                  </div>

                  <div className="col-span-12 sm:col-span-4 flex flex-row sm:flex-col gap-3 sm:gap-4">
                    <div className="w-1/2 sm:w-full">
                      <EditorialImage
                        src={IMAGES.ultrasound}
                        alt="Calm modern ultrasound imaging examination room"
                        priority
                        containerClassName="aspect-[4/3] w-full border border-[#0B060D]/10"
                        className="w-full h-full object-cover"
                        fallbackTitle="Sonography Suite"
                      />
                    </div>
                    <div className="w-1/2 sm:w-full bg-[#FFE6A7] p-3.5 sm:p-4 flex flex-col justify-between">
                      <span className="text-[11px] font-medium text-[#5D5557]">
                        Diagnostic Suites
                      </span>
                      <p className="font-display text-sm font-bold text-[#0B060D] leading-snug mt-2">
                        Pathology, Imaging & Cardiac Testing Under One Roof
                      </p>
                    </div>
                  </div>
                </div>

                {/* Integrated Floating Appointment Enquiry Panel */}
                <form
                  onSubmit={handleHeroQuickBook}
                  className="relative z-20 mt-4 bg-[#0B060D] text-white p-4 sm:p-5 border border-[#0B060D]"
                  aria-label="Quick appointment enquiry"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="hero-service-select"
                        className="block text-[11px] font-medium text-[#FFE6A7] mb-1"
                      >
                        Select a Service
                      </label>
                      <select
                        id="hero-service-select"
                        value={heroService}
                        onChange={(e) => setHeroService(e.target.value)}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white/[0.08] border border-white/20 text-white focus:border-[#F44708]"
                      >
                        <option value="Blood Labs" className="bg-[#0B060D]">Blood Labs</option>
                        <option value="Ultrasound" className="bg-[#0B060D]">Ultrasound</option>
                        <option value="X-Ray" className="bg-[#0B060D]">X-Ray</option>
                        <option value="ECG" className="bg-[#0B060D]">ECG</option>
                        <option value="TMT (Treadmill Test)" className="bg-[#0B060D]">TMT (Treadmill Test)</option>
                        <option value="Health Packages" className="bg-[#0B060D]">Health Packages</option>
                        <option value="Departments & Doctor Consultation" className="bg-[#0B060D]">Doctor Consultation</option>
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="hero-date-input"
                        className="block text-[11px] font-medium text-[#FFE6A7] mb-1"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="hero-date-input"
                        type="date"
                        min={todayIso}
                        value={heroDate}
                        onChange={(e) => setHeroDate(e.target.value)}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white/[0.08] border border-white/20 text-white focus:border-[#F44708] tabular-nums"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <button
                        type="submit"
                        className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold bg-[#F44708] hover:bg-[#D63C04] text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 02: QUICK DIAGNOSTIC ACCESS */}
      <section
        id="quick-diagnostic-access"
        className="bg-[#FAF8F6] border-b border-[#E8E3E0] py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F44708] mb-2">
                02. Quick Diagnostic Access
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B060D]">
                What Diagnostic Service Are You Looking For?
              </h2>
            </div>
            <p className="text-sm text-[#5D5557] max-w-md leading-relaxed">
              Select any diagnostic category below to preview what the service supports, or jump directly to its dedicated clinical guide.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Diagnostic Service Categories"
            className="flex flex-wrap lg:flex-nowrap gap-2 pb-6 border-b border-[#E8E3E0] overflow-x-auto"
          >
            {DIAGNOSTIC_SERVICES.map((service) => {
              const isSelected = service.slug === activeDiscoverySlug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDiscoverySlug(service.slug)}
                  onMouseEnter={() => setActiveDiscoverySlug(service.slug)}
                  className={`group flex items-center gap-3 px-4 py-3 text-left border transition-all duration-200 cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-[#0B060D] text-white border-[#0B060D]'
                      : 'bg-white text-[#0B060D] border-[#E8E3E0] hover:border-[#0B060D]'
                  }`}
                >
                  <span
                    className={`text-xs tabular-nums font-semibold ${
                      isSelected ? 'text-[#FFE6A7]' : 'text-[#5D5557]'
                    }`}
                  >
                    {service.index}
                  </span>
                  <span className="text-sm font-semibold whitespace-nowrap">
                    {service.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#E8E3E0] p-6 sm:p-8 flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#FAF8F6] border border-[#E8E3E0]">
                      <ServiceMiniGlyph slug={activeDiscovery.slug} active />
                    </div>
                    <div>
                      <p className="text-xs text-[#5D5557]">{activeDiscovery.categoryLabel}</p>
                      <h3 className="font-display text-2xl font-bold text-[#0B060D]">
                        {activeDiscovery.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#5D5557] leading-relaxed">
                    {activeDiscovery.summary}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[#F0ECE9]">
                    {activeDiscovery.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-xs sm:text-sm text-[#0B060D] flex items-start gap-2"
                      >
                        <Check
                          className="w-4 h-4 text-[#F44708] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:col-span-6">
                  <EditorialImage
                    src={activeDiscovery.image}
                    alt={activeDiscovery.imageAlt}
                    containerClassName="aspect-[4/3] w-full"
                    className="w-full h-full object-cover"
                    fallbackTitle={activeDiscovery.title}
                  />
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E8E3E0] flex flex-wrap items-center justify-between gap-4">
                <a
                  href={activeDiscovery.route}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(activeDiscovery.route);
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
                >
                  <span>{activeDiscovery.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => scrollToEnquiry(activeDiscovery.title)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#F44708] hover:bg-[#D63C04] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Enquire About {activeDiscovery.shortTitle}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="/health-packages"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/health-packages');
                }}
                className="sm:col-span-2 bg-[#FFE6A7] p-6 flex flex-col justify-between group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#5D5557]">Preventive Routine</p>
                    <h4 className="font-display text-xl font-bold text-[#0B060D] mt-1">
                      Health Packages
                    </h4>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-[#F44708] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs sm:text-sm text-[#0B060D]/80 mt-3 leading-relaxed">
                  Structured preventive health check-ups combining lab work, cardiac checks, and imaging support.
                </p>
              </a>

              <a
                href="/services/ecg"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services/ecg');
                }}
                className="bg-[#0B060D] text-white p-5 flex flex-col justify-between group hover:bg-[#170F1A] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#FFE6A7] tabular-nums">04 · 05</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
                </div>
                <div className="mt-5">
                  <h4 className="font-display text-lg font-bold">ECG & TMT</h4>
                  <p className="text-xs text-white/75 mt-1.5 leading-relaxed">
                    Resting heart rhythm recording and supervised treadmill testing.
                  </p>
                </div>
              </a>

              <a
                href="/departments"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/departments');
                }}
                className="bg-white border border-[#E8E3E0] p-5 flex flex-col justify-between group hover:border-[#0B060D] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#5D5557] tabular-nums">07</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#0B060D] group-hover:text-[#F44708]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-5">
                  <h4 className="font-display text-lg font-bold text-[#0B060D]">
                    Doctor Consultation
                  </h4>
                  <p className="text-xs text-[#5D5557] mt-1.5 leading-relaxed">
                    Connect with medical departments for guidance and report review.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
