import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ClipboardCheck,
  Building2,
  Stethoscope,
  FileCheck2,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import {
  PROCESS_STEPS,
  FACILITY_SPACES,
  HEALTH_PACKAGES,
  DEPARTMENTS,
} from '../data/diagnosticsData';
import { EditorialImage } from './Graphics';

interface HomeJourneyAndPackagesProps {
  navigate: (path: string) => void;
  scrollToEnquiry: (serviceLabel?: string) => void;
}

const PROCESS_ICONS = [ClipboardCheck, Calendar, Building2, Stethoscope, FileCheck2];

export const HomeJourneyAndPackages: React.FC<HomeJourneyAndPackagesProps> = ({
  navigate,
  scrollToEnquiry,
}) => {
  const [activePackageId, setActivePackageId] = useState<string>(HEALTH_PACKAGES[1].id);
  const [activeDeptId, setActiveDeptId] = useState<string>(DEPARTMENTS[0].id);

  const activePackage =
    HEALTH_PACKAGES.find((p) => p.id === activePackageId) || HEALTH_PACKAGES[1];
  const activeDept = DEPARTMENTS.find((d) => d.id === activeDeptId) || DEPARTMENTS[0];

  return (
    <>
      {/* SECTION 04: VISUAL JOURNEY THROUGH OUR DIAGNOSTIC PROCESS */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold text-[#F44708] mb-2">
              04. Your Visit, Step by Step
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B060D]">
              From Appointment to Diagnostic Report –{' '}
              <span className="font-editorial italic font-medium text-[#5D5557]">
                A Clearer Patient Journey.
              </span>
            </h2>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-[#E8E3E0]"
              aria-hidden="true"
            />
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative">
              {PROCESS_STEPS.map((step, idx) => {
                const Icon = PROCESS_ICONS[idx];
                return (
                  <li key={step.number} className="relative flex flex-col">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="relative z-10 w-12 h-12 flex items-center justify-center bg-white border border-[#0B060D] text-[#0B060D]">
                        <Icon className="w-5 h-5 text-[#F44708]" aria-hidden="true" />
                      </div>
                      <span className="font-display text-xs font-bold text-[#5D5557] tabular-nums bg-white pr-2">
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B060D] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#5D5557] leading-relaxed">{step.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 05: INSIDE OUR DIAGNOSTIC ENVIRONMENT */}
      <section className="bg-[#FAF8F6] py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#F44708] mb-2">
                05. Inside Our Diagnostic Environment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B060D]">
                A Closer Look at the Diagnostic Experience.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm text-[#5D5557] leading-relaxed">
                Designed to feel calm, bright, and straightforward from the moment you walk in—each testing room is arranged for privacy, attentive assistance, and clear clinical workflow.
              </p>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about');
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
              >
                <span>Explore Our Facilities</span>
                <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 group">
              <EditorialImage
                src={FACILITY_SPACES[0].image}
                alt={FACILITY_SPACES[0].label}
                containerClassName="aspect-[16/10] w-full border border-[#E8E3E0]"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                fallbackTitle={FACILITY_SPACES[0].label}
              />
              <div className="pt-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B060D]">
                    {FACILITY_SPACES[0].label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D5557] mt-1">
                    {FACILITY_SPACES[0].caption}
                  </p>
                </div>
                <a
                  href={FACILITY_SPACES[0].serviceRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(FACILITY_SPACES[0].serviceRoute);
                  }}
                  aria-label={`View ${FACILITY_SPACES[0].label}`}
                  className="text-[#0B060D] hover:text-[#F44708] shrink-0 p-1"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between group">
              <EditorialImage
                src={FACILITY_SPACES[1].image}
                alt={FACILITY_SPACES[1].label}
                containerClassName="aspect-[4/3] w-full border border-[#E8E3E0]"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                fallbackTitle={FACILITY_SPACES[1].label}
              />
              <div className="bg-[#FFE6A7]/65 p-4 mt-3">
                <h3 className="font-display text-base font-bold text-[#0B060D]">
                  {FACILITY_SPACES[1].label}
                </h3>
                <p className="text-xs sm:text-sm text-[#5D5557] mt-1">
                  {FACILITY_SPACES[1].caption}
                </p>
              </div>
            </div>

            {FACILITY_SPACES.slice(2, 5).map((space) => (
              <div key={space.id} className="md:col-span-4 group">
                <EditorialImage
                  src={space.image}
                  alt={space.label}
                  containerClassName="aspect-[4/3] w-full border border-[#E8E3E0]"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  fallbackTitle={space.label}
                />
                <div className="pt-3">
                  <h3 className="font-display text-base font-bold text-[#0B060D]">
                    {space.label}
                  </h3>
                  <p className="text-xs text-[#5D5557] mt-1 leading-relaxed">{space.caption}</p>
                </div>
              </div>
            ))}

            <div className="md:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-[#E8E3E0] p-5 sm:p-7 items-center mt-2">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold text-[#F44708]">Patient Consultation Space</p>
                <h3 className="font-display text-2xl font-bold text-[#0B060D]">
                  {FACILITY_SPACES[5].label}
                </h3>
                <p className="text-sm text-[#5D5557] leading-relaxed">
                  {FACILITY_SPACES[5].caption} Whether you are clarifying which tests are appropriate or sitting down with a physician to understand your completed reports, our rooms are designed for unhurried conversation.
                </p>
                <div className="pt-2">
                  <a
                    href="/doctor-consultation"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/doctor-consultation');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
                  >
                    <span>Learn About Consultations</span>
                    <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="lg:col-span-7">
                <EditorialImage
                  src={FACILITY_SPACES[5].image}
                  alt={FACILITY_SPACES[5].label}
                  containerClassName="aspect-[16/9] w-full"
                  fallbackTitle={FACILITY_SPACES[5].label}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: HEALTH PACKAGES */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F44708] mb-2">
                06. Preventive Health Check-Ups
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B060D]">
                Make Preventive Health Checks Part of Your Routine.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToEnquiry('Health Packages')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#F44708] hover:bg-[#D63C04] transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              <span>Find the Right Health Package</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#E8E3E0] border-y border-[#E8E3E0]">
              {HEALTH_PACKAGES.map((pkg, idx) => {
                const isSelected = pkg.id === activePackage.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setActivePackageId(pkg.id)}
                    className={`w-full text-left py-5 px-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#0B060D] text-white'
                        : 'bg-white hover:bg-[#FAF8F6] text-[#0B060D]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`tabular-nums font-semibold ${
                            isSelected ? 'text-[#FFE6A7]' : 'text-[#5D5557]'
                          }`}
                        >
                          0{idx + 1}.
                        </span>
                        {pkg.featured && (
                          <span className="font-semibold text-[#F44708]">
                            Frequently Requested
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold">{pkg.name}</h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          isSelected ? 'text-white/75' : 'text-[#5D5557]'
                        }`}
                      >
                        {pkg.audience}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                        isSelected ? 'text-[#F44708] translate-x-0.5' : 'text-[#5D5557]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#FFE6A7] p-7 sm:p-10 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0B060D]/15">
                  <span className="text-xs font-semibold text-[#F44708]">
                    Selected Check-Up Pathway
                  </span>
                  <span className="text-xs font-medium text-[#0B060D]">
                    {activePackage.feeNote}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B060D]">
                    {activePackage.name}
                  </h3>
                  <p className="text-sm font-medium text-[#5D5557] mt-1">
                    Intended for: {activePackage.audience}
                  </p>
                  <p className="text-sm sm:text-base text-[#0B060D]/85 mt-4 leading-relaxed">
                    {activePackage.purpose}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div>
                    <p className="text-xs font-semibold text-[#0B060D] mb-2.5">
                      Typical Scope & Categories
                    </p>
                    <ul className="space-y-2">
                      {activePackage.includedCategories.map((item) => (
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

                  <div className="bg-white/75 p-4 sm:p-5 space-y-2 border border-[#0B060D]/10">
                    <p className="text-xs font-semibold text-[#0B060D]">
                      Preparation & Confirmation Note
                    </p>
                    <p className="text-xs sm:text-sm text-[#5D5557] leading-relaxed">
                      {activePackage.preparationNote}
                    </p>
                    <p className="text-[11px] text-[#5D5557] pt-2 border-t border-[#0B060D]/10">
                      Exact test lists and current charges are provided directly by our centre upon enquiry.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#0B060D]/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => scrollToEnquiry('Health Packages')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors cursor-pointer"
                >
                  <span>Enquire for This Package</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="/health-packages"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/health-packages');
                  }}
                  className="text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
                >
                  Compare All Packages
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: DEPARTMENTS & DOCTOR CONSULTATION */}
      <section className="bg-[#FAF8F6] py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F44708] mb-2">
                07. Departments & Consultation Directory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B060D]">
                Connect with the Right Medical Department.
              </h2>
            </div>
            <a
              href="/doctor-consultation"
              onClick={(e) => {
                e.preventDefault();
                navigate('/doctor-consultation');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
            >
              <span>View Consultation Details</span>
              <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white border border-[#E8E3E0] p-5 sm:p-7 space-y-5">
              <EditorialImage
                src={activeDept.image}
                alt={activeDept.name}
                containerClassName="aspect-[16/10] w-full"
                fallbackTitle={activeDept.name}
              />
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#5D5557]">{activeDept.focus}</p>
                <h3 className="font-display text-2xl font-bold text-[#0B060D]">
                  {activeDept.name}
                </h3>
                <p className="text-sm text-[#5D5557] leading-relaxed">{activeDept.description}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8E3E0] text-xs">
                <div>
                  <p className="text-[#5D5557]">Clinical Team</p>
                  <p className="font-semibold text-[#0B060D] mt-0.5">{activeDept.doctorInfo}</p>
                </div>
                <div>
                  <p className="text-[#5D5557]">Availability</p>
                  <p className="font-semibold text-[#0B060D] mt-0.5">{activeDept.availability}</p>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToEnquiry('Departments & Doctor Consultation')}
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors cursor-pointer"
                >
                  Enquire for Consultation
                </button>
                <a
                  href={activeDept.relatedServiceRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(activeDept.relatedServiceRoute);
                  }}
                  className="text-xs sm:text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
                >
                  Explore Related Service
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#E8E3E0] border-y border-[#E8E3E0] bg-white">
              {DEPARTMENTS.map((dept, i) => {
                const isCurrent = dept.id === activeDept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveDeptId(dept.id)}
                    onMouseEnter={() => setActiveDeptId(dept.id)}
                    className={`w-full text-left p-5 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                      isCurrent ? 'bg-[#0B060D] text-white' : 'hover:bg-[#FAF8F6] text-[#0B060D]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isCurrent ? 'text-[#FFE6A7]' : 'text-[#F44708]'
                          }`}
                        >
                          0{i + 1}.
                        </span>
                        <h4 className="font-display text-base font-bold">{dept.name}</h4>
                      </div>
                      <p
                        className={`text-xs pl-6 ${
                          isCurrent ? 'text-white/75' : 'text-[#5D5557]'
                        }`}
                      >
                        {dept.focus}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 ${
                        isCurrent ? 'text-[#F44708]' : 'text-[#5D5557]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
