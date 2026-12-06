import React from 'react';
import { ArrowRight, Check, Clock, Phone, MapPin } from 'lucide-react';
import {
  CENTRE_INFO,
  DEPARTMENTS,
  FACILITY_SPACES,
  HEALTH_PACKAGES,
  IMAGES,
  TRUST_PILLARS,
} from '../data/diagnosticsData';
import { EditorialImage, ScanArcGraphic } from '../components/Graphics';
import { AppointmentEnquiryForm } from '../components/AppointmentEnquiryForm';

interface PageNavProps {
  navigate: (path: string, prefillService?: string, prefillDate?: string) => void;
}

/* ============================================================================
   ABOUT OUR DIAGNOSTIC CENTRE (/about)
   ============================================================================ */
export const AboutPage: React.FC<PageNavProps> = ({ navigate }) => (
  <div>
    <section className="bg-[#0B060D] text-white py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#FFE6A7]">About Veyra Diagnostics</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Clarity, Calm Spaces, and{' '}
            <span className="font-editorial italic font-medium text-[#FFE6A7]">
              Patient-First Diagnostics.
            </span>
          </h1>
          <p className="text-base text-white/80 leading-relaxed">
            Veyra Diagnostics brings together clinical blood laboratories, ultrasound sonography, diagnostic X-ray, ECG, supervised treadmill testing (TMT), preventive health packages, and doctor consultations under one thoughtfully organised roof.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('/book-appointment')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F44708] hover:bg-[#D63C04] text-white transition-colors cursor-pointer"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="lg:col-span-6">
          <EditorialImage
            src={IMAGES.heroSpecialist}
            alt="Diagnostic specialist reviewing medical scans inside Veyra Diagnostics"
            priority
            containerClassName="aspect-[4/3] w-full border border-white/15"
            fallbackTitle="Veyra Diagnostics"
          />
        </div>
      </div>
    </section>

    <section className="bg-white py-16 lg:py-24 border-b border-[#E8E3E0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-semibold text-[#F44708]">Our Approach</p>
          <h2 className="font-display text-3xl font-bold text-[#0B060D]">
            How We Support Every Patient Visit
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRUST_PILLARS.map((p) => (
            <div key={p.number} className="border-t border-[#E8E3E0] pt-5 space-y-2.5">
              <span className="text-xs font-bold text-[#F44708] tabular-nums">{p.number}.</span>
              <h3 className="font-display text-lg font-bold text-[#0B060D]">{p.title}</h3>
              <p className="text-sm text-[#5D5557] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#FAF8F6] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-semibold text-[#F44708]">Our Diagnostic Suites</p>
          <h2 className="font-display text-3xl font-bold text-[#0B060D]">
            Inside Our Clinical Spaces
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITY_SPACES.map((space) => (
            <div key={space.id} className="bg-white border border-[#E8E3E0]">
              <EditorialImage
                src={space.image}
                alt={space.label}
                containerClassName="aspect-[4/3] w-full"
                fallbackTitle={space.label}
              />
              <div className="p-5 space-y-2">
                <h3 className="font-display text-base font-bold text-[#0B060D]">{space.label}</h3>
                <p className="text-xs sm:text-sm text-[#5D5557] leading-relaxed">{space.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   HEALTH PACKAGES PAGE (/health-packages)
   ============================================================================ */
export const HealthPackagesPage: React.FC<PageNavProps> = ({ navigate }) => (
  <div>
    <section className="bg-[#FFF7E2] border-b border-[#EBD8A8] py-16 lg:py-22">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#F44708]">Preventive Health Check-Ups</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B060D]">
            Preventive Check-Up Packages Tailored to Your Routine.
          </h1>
          <p className="text-base text-[#5D5557] leading-relaxed">
            Explore our organised preventive health check-up pathways. Because individual health needs vary, our coordination desk provides current verified test lists, preparation notes, and applicable fees upon enquiry.
          </p>
          <a
            href="#packages-enquiry"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F44708] hover:bg-[#D63C04] text-white transition-colors"
          >
            <span>Find the Right Health Package</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <div className="lg:col-span-6">
          <EditorialImage
            src={IMAGES.healthPackages}
            alt="Care coordinator discussing preventive health check-up report with patient"
            priority
            containerClassName="aspect-[4/3] w-full border border-[#0B060D]/15"
            fallbackTitle="Health Packages"
          />
        </div>
      </div>
    </section>

    <section className="bg-white py-16 lg:py-24 border-b border-[#E8E3E0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#F44708]">Side-by-Side Comparison</p>
          <h2 className="font-display text-3xl font-bold text-[#0B060D]">
            Available Check-Up Enquiry Pathways
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {HEALTH_PACKAGES.map((pkg, idx) => (
            <article
              key={pkg.id}
              className={`p-7 sm:p-9 border flex flex-col justify-between space-y-6 ${
                pkg.featured
                  ? 'bg-[#FFE6A7] border-[#0B060D]'
                  : 'bg-[#FAF8F6] border-[#E8E3E0]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#F44708] tabular-nums">0{idx + 1}.</span>
                  <span className="text-[#5D5557] font-medium">{pkg.feeNote}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B060D]">{pkg.name}</h3>
                <p className="text-xs font-semibold text-[#5D5557]">Audience: {pkg.audience}</p>
                <p className="text-sm text-[#0B060D]/85 leading-relaxed">{pkg.purpose}</p>

                <ul className="space-y-2 pt-3 border-t border-[#0B060D]/12">
                  {pkg.includedCategories.map((cat) => (
                    <li key={cat} className="text-sm text-[#0B060D] flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#F44708] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-[#5D5557] pt-3 border-t border-[#0B060D]/10">
                  <strong className="text-[#0B060D]">Preparation:</strong> {pkg.preparationNote}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment', 'Health Packages')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0B060D] text-white hover:bg-[#F44708] transition-colors cursor-pointer"
                >
                  <span>Enquire About This Package</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="packages-enquiry" className="bg-[#0B060D] text-white py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#FFE6A7]">Package Guidance</p>
          <h2 className="font-display text-3xl font-bold">Request Current Package Details & Fees</h2>
        </div>
        <div className="bg-[#130C16] border border-white/15 p-6 sm:p-8">
          <AppointmentEnquiryForm defaultService="Health Packages" variant="dark" />
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   DEPARTMENTS PAGE (/departments)
   ============================================================================ */
export const DepartmentsPage: React.FC<PageNavProps> = ({ navigate }) => (
  <div>
    <section className="bg-white border-b border-[#E8E3E0] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold text-[#F44708]">Medical & Diagnostic Directory</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B060D]">
            Departments at Veyra Diagnostics
          </h1>
          <p className="text-base text-[#5D5557] leading-relaxed">
            Explore our core diagnostic and clinical departments designed to guide you smoothly from initial test enquiry through physician consultation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/doctor-consultation')}
          className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F44708] hover:bg-[#D63C04] text-white transition-colors cursor-pointer self-start lg:self-auto"
        >
          <span>Doctor Consultation Info</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>

    <section className="bg-[#FAF8F6] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {DEPARTMENTS.map((dept, idx) => (
          <article
            key={dept.id}
            className="bg-white border border-[#E8E3E0] grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <EditorialImage
                src={dept.image}
                alt={dept.name}
                containerClassName="aspect-[4/3] lg:h-full w-full"
                fallbackTitle={dept.name}
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#F44708] tabular-nums">
                  0{idx + 1}. {dept.focus}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B060D]">
                  {dept.name}
                </h2>
                <p className="text-sm sm:text-base text-[#5D5557] leading-relaxed">
                  {dept.description}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#E8E3E0] text-xs sm:text-sm">
                <div>
                  <p className="text-[#5D5557]">Team</p>
                  <p className="font-semibold text-[#0B060D] mt-0.5">{dept.doctorInfo}</p>
                </div>
                <div>
                  <p className="text-[#5D5557]">Consultation / Testing Hours</p>
                  <p className="font-semibold text-[#0B060D] mt-0.5">{dept.availability}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment', 'Departments & Doctor Consultation')}
                  className="px-5 py-2.5 text-sm font-semibold bg-[#0B060D] text-white hover:bg-[#F44708] transition-colors cursor-pointer"
                >
                  Request Appointment
                </button>
                <a
                  href={dept.relatedServiceRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(dept.relatedServiceRoute);
                  }}
                  className="text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
                >
                  View Related Service
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);

/* ============================================================================
   DOCTOR CONSULTATION PAGE (/doctor-consultation)
   ============================================================================ */
export const DoctorConsultationPage: React.FC<PageNavProps> = () => (
  <div>
    <section className="bg-[#0B060D] text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#FFE6A7]">Clinical Guidance</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Doctor Consultations & Diagnostic Report Reviews.
          </h1>
          <p className="text-base text-white/80 leading-relaxed">
            Schedule an in-person consultation with available physicians at Veyra Diagnostics to discuss symptoms, confirm relevant diagnostic tests, or review completed lab and imaging reports clearly.
          </p>
        </div>
        <div className="lg:col-span-6">
          <EditorialImage
            src={IMAGES.doctorConsultation}
            alt="Doctor consulting calmly with a patient in a bright clinical office"
            priority
            containerClassName="aspect-[4/3] w-full border border-white/15"
            fallbackTitle="Doctor Consultation"
          />
        </div>
      </div>
    </section>

    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-3xl font-bold text-[#0B060D]">
            What to Bring to Your Consultation
          </h2>
          <ul className="space-y-3 text-sm text-[#5D5557]">
            {[
              'Recent blood lab, ultrasound, X-ray, ECG, or TMT reports.',
              'A current list of prescribed medications and dosages.',
              'Any prior consultation notes or discharge summaries.',
              'Specific questions you would like your physician to clarify.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[#0B060D]">
                <Check className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="bg-[#FFF7E2] border border-[#EBD8A8] p-5 text-xs sm:text-sm text-[#5D5557] leading-relaxed">
            Consultation timings depend on physician schedules. Submitting an enquiry allows our desk to confirm the earliest suitable slot directly with you.
          </div>
        </div>
        <div className="lg:col-span-7 bg-[#FAF8F6] border border-[#E8E3E0] p-6 sm:p-9">
          <AppointmentEnquiryForm
            defaultService="Departments & Doctor Consultation"
            variant="light"
          />
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   APPOINTMENT BOOKING PAGE (/book-appointment)
   ============================================================================ */
export const BookAppointmentPage: React.FC<{
  defaultService?: string;
  defaultDate?: string;
}> = ({ defaultService, defaultDate }) => (
  <section className="bg-[#FAF8F6] py-14 lg:py-24">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-5 space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#F44708]">Appointment Request</p>
          <ScanArcGraphic className="w-16 h-16 opacity-70" tone="light" />
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#0B060D]">
          Book Your Diagnostic Appointment.
        </h1>
        <p className="text-base text-[#5D5557] leading-relaxed">
          Complete the enquiry form to request an appointment for Blood Labs, Ultrasound, X-Ray, ECG, TMT, Preventive Health Packages, or Doctor Consultation.
        </p>

        <div className="bg-white border border-[#E8E3E0] p-6 space-y-4 text-sm">
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
            <div className="tabular-nums">
              <p className="font-semibold text-[#0B060D]">Centre Hours</p>
              {CENTRE_INFO.hours.map((h) => (
                <p key={h.days} className="text-xs text-[#5D5557] mt-1">
                  {h.days}: {h.time}
                </p>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#0B060D]">Patient Desk</p>
              <a
                href={CENTRE_INFO.phoneHref}
                className="text-xs text-[#5D5557] hover:text-[#F44708] tabular-nums"
              >
                {CENTRE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#0B060D]">Address</p>
              <p className="text-xs text-[#5D5557] mt-0.5">{CENTRE_INFO.fullAddress}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-[#0B060D] text-white p-6 sm:p-10">
        <AppointmentEnquiryForm
          defaultService={defaultService}
          defaultDate={defaultDate}
          variant="dark"
        />
      </div>
    </div>
  </section>
);
