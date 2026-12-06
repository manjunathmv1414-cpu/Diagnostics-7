import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowLeft,
  ArrowUpRight,
} from 'lucide-react';
import {
  CENTRE_INFO,
  DIAGNOSTIC_SERVICES,
  HEALTH_ARTICLES,
  HOME_FAQS,
  HealthArticle,
} from '../data/diagnosticsData';
import { EditorialImage } from '../components/Graphics';
import { AppointmentEnquiryForm } from '../components/AppointmentEnquiryForm';

interface PageNavProps {
  navigate: (path: string, prefillService?: string) => void;
}

/* ============================================================================
   PATIENT INFORMATION PAGE (/patient-information)
   ============================================================================ */
export const PatientInfoPage: React.FC<PageNavProps> = ({ navigate }) => (
  <div>
    <section className="bg-white border-b border-[#E8E3E0] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-xs font-semibold text-[#F44708]">Patient Resources</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B060D]">
            Patient Information & Visit Essentials
          </h1>
          <p className="text-base text-[#5D5557] leading-relaxed max-w-2xl">
            Everything you need to plan your visit smoothly—from bringing referral notes and understanding test preparation to collecting completed diagnostic reports.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <button
            type="button"
            onClick={() => navigate('/test-preparation')}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors cursor-pointer"
          >
            <span>Open Test Preparation Guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>

    <section className="bg-[#FAF8F6] py-16 lg:py-24 border-b border-[#E8E3E0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white border border-[#E8E3E0] p-7 space-y-4">
          <span className="text-xs font-bold text-[#F44708]">01. Before You Arrive</span>
          <h2 className="font-display text-xl font-bold text-[#0B060D]">
            Documents & Requisitions
          </h2>
          <ul className="space-y-2.5 text-sm text-[#5D5557]">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#F44708] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Doctor’s test prescription or referral note (if applicable).</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#F44708] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Valid photo identification for accurate patient registration.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#F44708] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Previous blood work or scan reports for clinical comparison.</span>
            </li>
          </ul>
        </div>

        <div className="bg-[#FFE6A7] p-7 space-y-4">
          <span className="text-xs font-bold text-[#F44708]">02. During Your Visit</span>
          <h2 className="font-display text-xl font-bold text-[#0B060D]">
            Patient Support & Comfort
          </h2>
          <p className="text-sm text-[#0B060D]/85 leading-relaxed">
            Our reception desk assists with registration, guides you to each testing suite, and coordinates sequential visits if you are completing multiple tests in a single morning.
          </p>
          <p className="text-xs text-[#5D5557] leading-relaxed">
            Please inform staff immediately if you require wheelchair assistance, have mobility considerations, or feel unwell while fasting.
          </p>
        </div>

        <div id="reports" className="bg-[#0B060D] text-white p-7 space-y-4">
          <span className="text-xs font-bold text-[#FFE6A7]">03. Report Collection</span>
          <h2 className="font-display text-xl font-bold text-white">
            Accessing Your Diagnostic Report
          </h2>
          <p className="text-sm text-white/80 leading-relaxed">
            Before leaving the centre, you receive an acknowledgement slip indicating the expected turnaround time and available report delivery options—including in-centre printed pickup and verified digital sharing.
          </p>
          <p className="text-xs text-[#FFE6A7]">
            Bring your acknowledgement receipt or registered mobile number when collecting physical reports.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Test Preparation Guide', path: '/test-preparation' },
          { label: 'Frequently Asked Questions', path: '/faqs' },
          { label: 'Patient Health Articles', path: '/articles' },
        ].map((item) => (
          <a
            key={item.path}
            href={item.path}
            onClick={(e) => {
              e.preventDefault();
              navigate(item.path);
            }}
            className="bg-white border border-[#E8E3E0] hover:border-[#0B060D] p-5 flex items-center justify-between text-sm font-semibold text-[#0B060D] transition-colors"
          >
            <span>{item.label}</span>
            <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  </div>
);

/* ============================================================================
   TEST PREPARATION GUIDE (/test-preparation)
   ============================================================================ */
export const TestPreparationPage: React.FC<PageNavProps> = ({ navigate }) => (
  <div>
    <section className="bg-[#FFF7E2] border-b border-[#EBD8A8] py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-4">
        <p className="text-xs font-semibold text-[#F44708]">Preparation Reference</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B060D]">
          Test Preparation Guide
        </h1>
        <p className="text-base text-[#5D5557] leading-relaxed max-w-3xl">
          General guidance to help you know what questions to confirm ahead of your visit. Because diagnostic preparation depends on individual tests and medical history, always follow instructions provided by your referring doctor or confirmed by our desk.
        </p>
      </div>
    </section>

    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
        {DIAGNOSTIC_SERVICES.slice(0, 5).map((service) => (
          <div
            key={service.slug}
            className="border border-[#E8E3E0] p-6 sm:p-8 bg-[#FAF8F6] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E3E0] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#F44708] tabular-nums">
                  {service.index}. {service.categoryLabel}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B060D]">
                  {service.title} Preparation
                </h2>
              </div>
              <a
                href={service.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(service.route);
                }}
                className="text-xs sm:text-sm font-semibold text-[#0B060D] hover:text-[#F44708] inline-flex items-center gap-1.5"
              >
                <span>View Service Details</span>
                <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
              </a>
            </div>
            <ul className="space-y-2.5">
              {service.preparationGuidance.map((item) => (
                <li key={item} className="text-sm text-[#0B060D] flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  </div>
);

/* ============================================================================
   CONTACT US PAGE (/contact)
   ============================================================================ */
export const ContactPage: React.FC<PageNavProps> = () => (
  <div>
    <section className="bg-[#0B060D] text-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
        <p className="text-xs font-semibold text-[#FFE6A7]">Contact Veyra Diagnostics</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
          Speak With Our Patient Coordination Desk.
        </h1>
        <p className="text-base text-white/80 max-w-2xl leading-relaxed">
          Reach out for diagnostic test availability, appointment scheduling, health package details, or directions to our centre.
        </p>
      </div>
    </section>

    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FAF8F6] border border-[#E8E3E0] p-7 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#0B060D]">Centre Details</h2>
            <div className="space-y-4 text-sm text-[#5D5557]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
                <p>{CENTRE_INFO.fullAddress}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="text-[#0B060D] font-semibold hover:text-[#F44708] tabular-nums"
                >
                  {CENTRE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CENTRE_INFO.email}`}
                  className="text-[#0B060D] font-medium hover:text-[#F44708]"
                >
                  {CENTRE_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1 tabular-nums">
                  {CENTRE_INFO.hours.map((h) => (
                    <p key={h.days}>
                      <span className="font-semibold text-[#0B060D]">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <a
              href={CENTRE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F44708] hover:text-[#0B060D] transition-colors pt-2"
            >
              <span>Open Location in Google Maps</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#FAF8F6] border border-[#E8E3E0] p-6 sm:p-9">
          <h2 className="font-display text-2xl font-bold text-[#0B060D] mb-6">
            Send an Appointment or Service Enquiry
          </h2>
          <AppointmentEnquiryForm variant="light" />
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   FAQS PAGE (/faqs)
   ============================================================================ */
export const FaqsPage: React.FC<PageNavProps> = ({ navigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#F44708]">Help Centre</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#0B060D]">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#5D5557] leading-relaxed">
            Clear answers on appointment enquiries, diagnostic testing, preparation expectations, and report collection.
          </p>
        </div>

        <div className="divide-y divide-[#E8E3E0] border-y border-[#E8E3E0]">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#0B060D]">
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

        <div className="bg-[#FFE6A7] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B060D]">
              Still have a specific question?
            </h2>
            <p className="text-sm text-[#5D5557] mt-1">
              Our patient coordination team is happy to clarify preparation or appointment availability.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-6 py-3 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors cursor-pointer whitespace-nowrap"
          >
            Contact Our Desk
          </button>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   BLOG / HEALTH ARTICLES PAGE (/articles)
   ============================================================================ */
export const ArticlesPage: React.FC<PageNavProps> = ({ navigate }) => {
  const [selectedArticle, setSelectedArticle] = useState<HealthArticle | null>(null);

  if (selectedArticle) {
    return (
      <article className="bg-white py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5D5557] hover:text-[#0B060D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Health Articles</span>
          </button>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#5D5557]">
              <span className="font-semibold text-[#F44708]">{selectedArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.readTime}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B060D] leading-tight">
              {selectedArticle.title}
            </h1>
            <p className="text-base text-[#5D5557] leading-relaxed">{selectedArticle.excerpt}</p>
          </div>

          <EditorialImage
            src={selectedArticle.image}
            alt={selectedArticle.title}
            containerClassName="aspect-[16/10] w-full border border-[#E8E3E0]"
            fallbackTitle={selectedArticle.title}
          />

          <div className="space-y-6 pt-2">
            {selectedArticle.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h2 className="font-display text-xl font-bold text-[#0B060D]">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-[#5D5557] leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E8E3E0] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#5D5557]">
              For personal diagnostic guidance, consult a qualified physician.
            </p>
            <button
              type="button"
              onClick={() => navigate('/book-appointment')}
              className="px-5 py-2.5 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors cursor-pointer"
            >
              Book an Appointment
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#F44708]">Patient Education</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B060D]">
            Health Articles & Diagnostic Guides
          </h1>
          <p className="text-base text-[#5D5557] leading-relaxed">
            Plain-language guides to help patients feel informed before blood tests, imaging scans, cardiac evaluations, and annual check-ups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HEALTH_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-[#FAF8F6] border border-[#E8E3E0] flex flex-col justify-between"
            >
              <div>
                <EditorialImage
                  src={article.image}
                  alt={article.title}
                  containerClassName="aspect-[16/10] w-full"
                  fallbackTitle={article.title}
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#5D5557]">
                    <span className="font-semibold text-[#F44708]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0B060D] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#5D5557] leading-relaxed">{article.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   PRIVACY POLICY & TERMS (/privacy-policy & /terms-and-conditions)
   ============================================================================ */
export const LegalPage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const isPrivacy = type === 'privacy';
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-3 border-b border-[#E8E3E0] pb-6">
          <p className="text-xs font-semibold text-[#F44708]">Legal Information</p>
          <h1 className="font-display text-4xl font-bold text-[#0B060D]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="text-xs text-[#5D5557]">Last updated: November 2026 · {CENTRE_INFO.name}</p>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm sm:text-base text-[#5D5557] leading-relaxed">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#0B060D]">
                1. Information You Share With Us
              </h2>
              <p>
                When you submit an appointment enquiry or contact request through this website, we collect your name, phone number, email address, selected diagnostic service, preferred date, and optional notes strictly to coordinate your visit.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#0B060D]">
                2. Confidentiality of Diagnostic Information
              </h2>
              <p>
                Patient health records and diagnostic reports are handled with strict confidentiality and released only to the patient or authorised recipients according to centre verification procedures.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#0B060D]">
                3. Contact for Privacy Questions
              </h2>
              <p>
                For questions regarding how patient contact details are managed, email us at{' '}
                <a href={`mailto:${CENTRE_INFO.email}`} className="text-[#0B060D] underline">
                  {CENTRE_INFO.email}
                </a>
                .
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-sm sm:text-base text-[#5D5557] leading-relaxed">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#0B060D]">
                1. Appointment Enquiries & Confirmation
              </h2>
              <p>
                Submitting an online appointment request does not confirm an appointment until our patient coordination desk responds to verify service availability, slot timing, and test preparation instructions.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#0B060D]">
                2. Informational Purpose Only
              </h2>
              <p>
                Content on this website provides general overview information about diagnostic services and does not constitute medical advice, diagnosis, or treatment recommendations. Always consult a qualified healthcare professional regarding personal health decisions.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#0B060D]">
                3. Service Availability & Preparation
              </h2>
              <p>
                Specific tests, doctor consultation schedules, and package fees are subject to current centre availability and are confirmed directly by our patient desk.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   404 ERROR PAGE
   ============================================================================ */
export const NotFoundPage: React.FC<PageNavProps> = ({ navigate }) => (
  <section className="bg-[#FAF8F6] py-24 lg:py-32">
    <div className="max-w-xl mx-auto px-5 text-center space-y-6">
      <p className="font-display text-sm font-bold text-[#F44708] tabular-nums">Error 404</p>
      <h1 className="font-display text-4xl font-bold text-[#0B060D]">Page Not Found</h1>
      <p className="text-base text-[#5D5557] leading-relaxed">
        The diagnostic page or patient resource you requested could not be found. Return to the homepage or book an appointment directly.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 text-sm font-semibold bg-[#0B060D] text-white hover:bg-[#F44708] transition-colors cursor-pointer"
        >
          Return Home
        </button>
        <button
          type="button"
          onClick={() => navigate('/book-appointment')}
          className="px-6 py-3 text-sm font-semibold border border-[#0B060D] text-[#0B060D] hover:bg-white transition-colors cursor-pointer"
        >
          Book an Appointment
        </button>
      </div>
    </div>
  </section>
);
