import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { TRUST_PILLARS, HOME_FAQS } from '../data/diagnosticsData';
import { EcgWaveDivider, ScanArcGraphic } from './Graphics';
import { AppointmentEnquiryForm } from './AppointmentEnquiryForm';

interface HomeTrustAndConversionProps {
  navigate: (path: string) => void;
  selectedEnquiryService: string;
  selectedEnquiryDate: string;
}

export const HomeTrustAndConversion: React.FC<HomeTrustAndConversionProps> = ({
  navigate,
  selectedEnquiryService,
  selectedEnquiryDate,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      {/* SECTION 08: WHY PATIENTS CHOOSE OUR DIAGNOSTIC CENTRE */}
      <section className="relative bg-[#0B060D] text-white py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-white/15">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#F44708] mb-3">
                08. Patient-Centred Standards
              </p>
              <h2 className="font-display font-bold tracking-tight text-[#FFE6A7] leading-[1.08] text-[clamp(2rem,4vw,3.5rem)]">
                Healthcare Support Designed Around Patients.
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4">
              <ScanArcGraphic className="hidden lg:block w-24 h-24 opacity-80" tone="dark" />
              <p className="text-sm text-white/75 leading-relaxed lg:text-right">
                Every enquiry, examination, and report handover is built on straightforward communication and attentive care.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 pt-14">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.number} className="space-y-3 border-t border-white/12 pt-6">
                <span className="font-display text-sm font-bold text-[#F44708] tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="font-display text-xl font-bold text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09: FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <p className="text-xs font-semibold text-[#F44708]">09. Patient Guidance</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B060D]">
              Questions Before Your Visit?
            </h2>
            <p className="text-base text-[#5D5557] leading-relaxed">
              Find helpful information about diagnostic services, appointments, preparation, and reports.
            </p>
            <div className="bg-[#FFF7E2] border border-[#EBD8A8] p-5 space-y-2">
              <p className="text-xs font-semibold text-[#0B060D]">Preparation Note</p>
              <p className="text-xs sm:text-sm text-[#5D5557] leading-relaxed">
                Preparation steps vary depending on the specific test and your personal health history. Always follow the instructions confirmed by your doctor or our coordination desk.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-4 text-sm font-semibold">
              <a
                href="/test-preparation"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/test-preparation');
                }}
                className="text-[#0B060D] hover:text-[#F44708] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Test Preparation Guide</span>
                <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
              </a>
              <a
                href="/faqs"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/faqs');
                }}
                className="text-[#5D5557] hover:text-[#0B060D] transition-colors"
              >
                All FAQs
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E8E3E0] border-y border-[#E8E3E0]">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#0B060D] group-hover:text-[#F44708] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#5D5557] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F44708]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm text-[#5D5557] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: PATIENT ENQUIRY & APPOINTMENT CONVERSION */}
      <section
        id="appointment-enquiry"
        className="relative bg-[#0B060D] text-white py-16 lg:py-24 bg-diagnostic-grid-dark"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold text-[#FFE6A7]">10. Appointment Enquiry</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
                Take the Next Step Towards{' '}
                <span className="font-editorial italic font-medium text-[#FFE6A7]">
                  Better Health Awareness.
                </span>
              </h2>
              <p className="text-base text-white/80 leading-relaxed">
                Connect with our team to enquire about diagnostic services, available appointments, and health check-up options.
              </p>

              <div className="pt-2">
                <EcgWaveDivider dark />
              </div>

              <div className="border border-white/15 bg-white/[0.03] p-5 space-y-3 text-sm">
                <p className="font-display font-semibold text-[#FFE6A7]">
                  What happens after you submit?
                </p>
                <p className="text-white/75 leading-relaxed text-xs sm:text-sm">
                  Our patient coordination desk reviews your selected service and preferred date, then reaches out promptly to confirm available slots, test preparation instructions, and applicable fees.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#130C16] border border-white/15 p-6 sm:p-9">
              <AppointmentEnquiryForm
                defaultService={selectedEnquiryService}
                defaultDate={selectedEnquiryDate}
                variant="dark"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
