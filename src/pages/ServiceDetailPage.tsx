import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ArrowLeft } from 'lucide-react';
import { DIAGNOSTIC_SERVICES, ServiceSlug } from '../data/diagnosticsData';
import {
  EditorialImage,
  EcgWaveDivider,
  MolecularLineGraphic,
  UltrasoundWavesGraphic,
  ScanArcGraphic,
} from '../components/Graphics';
import { AppointmentEnquiryForm } from '../components/AppointmentEnquiryForm';

interface ServiceDetailPageProps {
  slug: ServiceSlug;
  navigate: (path: string, prefillService?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug, navigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const service = DIAGNOSTIC_SERVICES.find((s) => s.slug === slug) || DIAGNOSTIC_SERVICES[0];
  const related = service.relatedSlugs
    .map((rSlug) => DIAGNOSTIC_SERVICES.find((item) => item.slug === rSlug))
    .filter(Boolean);

  const isDarkHero = slug === 'ultrasound' || slug === 'ecg';
  const isCreamHero = slug === 'tmt';

  const heroBg = isDarkHero
    ? 'bg-[#0B060D] text-white'
    : isCreamHero
    ? 'bg-[#FFF7E2] text-[#0B060D]'
    : slug === 'x-ray'
    ? 'bg-[#FAF8F6] text-[#0B060D]'
    : 'bg-white text-[#0B060D]';

  return (
    <div>
      {/* Modality-Specific Hero Layout */}
      <section className={`${heroBg} border-b border-[#E8E3E0] py-12 lg:py-20`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className={`inline-flex items-center gap-2 text-xs font-medium transition-colors ${
                isDarkHero
                  ? 'text-[#FFE6A7] hover:text-white'
                  : 'text-[#5D5557] hover:text-[#0B060D]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to All Services</span>
            </a>
          </div>

          {slug === 'x-ray' ? (
            /* Panoramic Top-Text, Wide-Frame Radiology Composition */
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-semibold text-[#F44708]">
                    {service.index}. {service.categoryLabel}
                  </p>
                  <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                    {service.title} Services
                  </h1>
                  <p className="text-base sm:text-lg text-[#5D5557] leading-relaxed max-w-2xl">
                    {service.heroIntro}
                  </p>
                </div>
                <div className="lg:col-span-5 lg:text-right">
                  <a
                    href="#service-enquiry"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <EditorialImage
                src={service.image}
                alt={service.imageAlt}
                priority
                containerClassName="aspect-[16/8] w-full border border-[#E8E3E0]"
                fallbackTitle={service.title}
              />
            </div>
          ) : (
            /* Asymmetric Split Composition tailored per modality */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div
                className={`lg:col-span-6 space-y-6 ${
                  slug === 'ultrasound' ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <p
                    className={`text-xs font-semibold ${
                      isDarkHero ? 'text-[#FFE6A7]' : 'text-[#F44708]'
                    }`}
                  >
                    {service.index}. {service.categoryLabel}
                  </p>
                  {slug === 'blood-labs' && <MolecularLineGraphic className="w-24 h-12" />}
                  {slug === 'ultrasound' && <UltrasoundWavesGraphic className="w-24 h-12" />}
                  {slug === 'tmt' && <ScanArcGraphic className="w-16 h-16" tone="light" />}
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                  {service.title} Services
                </h1>

                <p
                  className={`text-base sm:text-lg leading-relaxed ${
                    isDarkHero ? 'text-white/80' : 'text-[#5D5557]'
                  }`}
                >
                  {service.heroIntro}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="#service-enquiry"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors"
                  >
                    <span>Request {service.title} Appointment</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/test-preparation"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/test-preparation');
                    }}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold border transition-colors ${
                      isDarkHero
                        ? 'border-white/25 text-white hover:border-[#FFE6A7]'
                        : 'border-[#0B060D] text-[#0B060D] hover:bg-[#0B060D] hover:text-white'
                    }`}
                  >
                    <span>Preparation Guide</span>
                  </a>
                </div>
              </div>

              <div
                className={`lg:col-span-6 relative ${
                  slug === 'ultrasound' ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                {slug === 'blood-labs' && (
                  <div
                    className="hidden sm:block absolute -bottom-4 -left-4 w-4/5 h-4/5 bg-[#FFE6A7]"
                    aria-hidden="true"
                  />
                )}
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt}
                  priority
                  containerClassName={`relative z-10 aspect-[4/3] w-full border ${
                    isDarkHero ? 'border-white/15' : 'border-[#0B060D]/12'
                  }`}
                  fallbackTitle={service.title}
                />
              </div>
            </div>
          )}

          {slug === 'ecg' && (
            <div className="mt-10">
              <EcgWaveDivider dark />
            </div>
          )}
        </div>
      </section>

      {/* Procedure Overview & Step-by-Step Walkthrough */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold text-[#F44708]">How It Works</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B060D]">
              Understanding the {service.title} Procedure
            </h2>
            <p className="text-base text-[#5D5557] leading-relaxed">
              {service.procedureOverview}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {service.procedureSteps.map((step, idx) => (
              <div
                key={step.step}
                className="bg-[#FAF8F6] border border-[#E8E3E0] p-6 space-y-2.5"
              >
                <span className="text-xs font-bold text-[#F44708] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B060D]">{step.step}</h3>
                <p className="text-sm text-[#5D5557] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation Guidance & Available Scope */}
      <section className="bg-[#FAF8F6] py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Preparation Guidance */}
          <div className="lg:col-span-6 bg-[#FFE6A7] p-7 sm:p-10 space-y-5">
            <p className="text-xs font-semibold text-[#F44708]">Before Your Appointment</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B060D]">
              Patient Preparation Guidance
            </h2>
            <ul className="space-y-3.5">
              {service.preparationGuidance.map((note) => (
                <li key={note} className="flex items-start gap-3 text-sm text-[#0B060D]">
                  <Check className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
                  <span className="leading-relaxed">{note}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#5D5557] pt-4 border-t border-[#0B060D]/15 leading-relaxed">
              Note: Preparation requirements differ depending on individual tests and medical circumstances. Always follow the specific instructions confirmed by your referring doctor or our patient desk.
            </p>
          </div>

          {/* Available Scope */}
          <div className="lg:col-span-6 bg-white border border-[#E8E3E0] p-7 sm:p-10 space-y-5">
            <p className="text-xs font-semibold text-[#F44708]">Service Scope</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B060D]">
              Available {service.title} Details
            </h2>
            <div className="divide-y divide-[#E8E3E0] border-y border-[#E8E3E0]">
              {service.availableScope.map((item, idx) => (
                <div key={item} className="py-3.5 flex items-center gap-3 text-sm text-[#0B060D]">
                  <span className="text-xs font-semibold text-[#5D5557] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E8E3E0]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#F44708] mb-2">Common Questions</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B060D]">
              {service.title} Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#E8E3E0] border-y border-[#E8E3E0]">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#0B060D]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#5D5557] transition-transform ${
                        isOpen ? 'rotate-180 text-[#F44708]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#5D5557] leading-relaxed">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Embedded Appointment Enquiry Section */}
      <section id="service-enquiry" className="bg-[#0B060D] text-white py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#FFE6A7]">Book or Enquire</p>
            <h2 className="font-display text-3xl font-bold text-white">
              Request a {service.title} Appointment
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Share your preferred date and any referral details. Our desk will confirm slot timings, preparation instructions, and current fees.
            </p>
          </div>
          <div className="bg-[#130C16] border border-white/15 p-6 sm:p-8">
            <AppointmentEnquiryForm defaultService={service.title} variant="dark" />
          </div>
        </div>
      </section>

      {/* Related Diagnostic Services */}
      <section className="bg-[#FAF8F6] py-16 border-t border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B060D] mb-8">
            Related Diagnostic Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map(
              (rel) =>
                rel && (
                  <a
                    key={rel.slug}
                    href={rel.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(rel.route);
                    }}
                    className="group bg-white border border-[#E8E3E0] hover:border-[#0B060D] transition-colors flex flex-col justify-between"
                  >
                    <EditorialImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      containerClassName="aspect-[16/10] w-full"
                      fallbackTitle={rel.title}
                    />
                    <div className="p-5 space-y-2">
                      <p className="text-xs text-[#5D5557]">{rel.categoryLabel}</p>
                      <h3 className="font-display text-lg font-bold text-[#0B060D] group-hover:text-[#F44708] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#5D5557] leading-relaxed">{rel.summary}</p>
                    </div>
                  </a>
                )
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
