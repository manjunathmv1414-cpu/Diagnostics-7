import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { DIAGNOSTIC_SERVICES, ServiceSlug } from '../data/diagnosticsData';
import {
  EditorialImage,
  EcgWaveDivider,
  MolecularLineGraphic,
  UltrasoundWavesGraphic,
} from './Graphics';

interface HomeServiceStoriesProps {
  navigate: (path: string) => void;
}

export const HomeServiceStories: React.FC<HomeServiceStoriesProps> = ({ navigate }) => {
  const serviceBySlug = (slug: ServiceSlug) =>
    DIAGNOSTIC_SERVICES.find((s) => s.slug === slug)!;

  const bloodLabs = serviceBySlug('blood-labs');
  const ultrasound = serviceBySlug('ultrasound');
  const xray = serviceBySlug('x-ray');
  const ecg = serviceBySlug('ecg');
  const tmt = serviceBySlug('tmt');
  const pkg = serviceBySlug('health-packages');
  const dept = serviceBySlug('departments');

  return (
    <section id="detailed-services" aria-label="Detailed Diagnostic Services">
      <div className="bg-white pt-16 lg:pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E3E0] pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F44708] mb-2">
              03. Diagnostic Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B060D]">
              Seven Core Diagnostic & Clinical Services,{' '}
              <span className="font-editorial italic font-medium text-[#5D5557]">
                Explained Clearly.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#5D5557] max-w-sm leading-relaxed">
            Every modality is supported by clear preparation guidance, patient-friendly rooms, and structured reporting.
          </p>
        </div>
      </div>

      {/* 3A. BLOOD LABS */}
      <div className="bg-white py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#F44708] tabular-nums">
                03A · {bloodLabs.categoryLabel}
              </span>
              <MolecularLineGraphic className="w-28 h-16 opacity-90" />
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0B060D] tracking-tight">
              {bloodLabs.title}
            </h3>
            <p className="text-base text-[#5D5557] leading-relaxed">{bloodLabs.summary}</p>

            <div className="divide-y divide-[#E8E3E0] border-y border-[#E8E3E0]">
              {bloodLabs.highlights.map((h, i) => (
                <div key={h} className="py-3 flex items-center gap-4 text-sm text-[#0B060D]">
                  <span className="text-xs font-semibold text-[#F44708] tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="font-medium">{h}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={bloodLabs.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(bloodLabs.route);
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#0B060D] text-white hover:bg-[#F44708] transition-colors"
              >
                <span>{bloodLabs.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div
              className="hidden sm:block absolute -bottom-4 -right-4 w-4/5 h-4/5 bg-[#FFE6A7]"
              aria-hidden="true"
            />
            <EditorialImage
              src={bloodLabs.image}
              alt={bloodLabs.imageAlt}
              containerClassName="relative z-10 aspect-[4/3] w-full border border-[#0B060D]/10"
              fallbackTitle={bloodLabs.title}
            />
          </div>
        </div>
      </div>

      {/* 3B. ULTRASOUND */}
      <div className="bg-[#0B060D] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <EditorialImage
              src={ultrasound.image}
              alt={ultrasound.imageAlt}
              containerClassName="aspect-[4/3] w-full border border-white/15"
              fallbackTitle={ultrasound.title}
            />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#FFE6A7] tabular-nums">
                03B · {ultrasound.categoryLabel}
              </span>
              <UltrasoundWavesGraphic className="w-24 h-14" />
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {ultrasound.title}
            </h3>
            <p className="text-base text-white/80 leading-relaxed">{ultrasound.summary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ultrasound.highlights.map((h) => (
                <div key={h} className="border border-white/15 bg-white/[0.03] p-4">
                  <p className="text-sm font-medium text-[#FFE6A7]">{h}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={ultrasound.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(ultrasound.route);
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors"
              >
                <span>{ultrasound.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3C. X-RAY */}
      <div className="bg-[#FAF8F6] border-y border-[#E8E3E0] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold text-[#F44708] tabular-nums">
                03C · {xray.categoryLabel}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0B060D] tracking-tight">
                {xray.title}
              </h3>
              <p className="text-base text-[#5D5557] leading-relaxed">{xray.summary}</p>
            </div>

            <div className="lg:col-span-7">
              <EditorialImage
                src={xray.image}
                alt={xray.imageAlt}
                containerClassName="aspect-[16/10] w-full border border-[#E8E3E0]"
                fallbackTitle={xray.title}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-8 border-t border-[#E8E3E0] items-center">
            {xray.highlights.map((h, idx) => (
              <div key={h} className="space-y-1">
                <span className="text-[11px] font-semibold text-[#5D5557] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-sm font-semibold text-[#0B060D]">{h}</p>
              </div>
            ))}
            <div className="sm:col-span-2 lg:col-span-1 lg:text-right">
              <a
                href={xray.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(xray.route);
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F44708] hover:text-[#0B060D] transition-colors"
              >
                <span>{xray.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3D. ECG */}
      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold text-[#F44708] tabular-nums">
                03D · {ecg.categoryLabel}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0B060D] tracking-tight">
                {ecg.title}
              </h3>
              <p className="text-base text-[#5D5557] leading-relaxed">{ecg.summary}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-2">
                {ecg.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-sm font-medium text-[#0B060D] flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 bg-[#F44708] shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href={ecg.route}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(ecg.route);
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold border border-[#0B060D] text-[#0B060D] hover:bg-[#0B060D] hover:text-white transition-colors"
                >
                  <span>{ecg.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={ecg.image}
                alt={ecg.imageAlt}
                containerClassName="aspect-[4/3] w-full border border-[#E8E3E0]"
                fallbackTitle={ecg.title}
              />
            </div>
          </div>

          <div className="mt-12">
            <EcgWaveDivider />
          </div>
        </div>
      </div>

      {/* 3E. TMT */}
      <div className="bg-[#FFF7E2] border-y border-[#EBD8A8] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <EditorialImage
              src={tmt.image}
              alt={tmt.imageAlt}
              containerClassName="aspect-[4/3] w-full border border-[#0B060D]/15"
              fallbackTitle={tmt.title}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold text-[#F44708] tabular-nums">
              03E · {tmt.categoryLabel}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0B060D] tracking-tight">
              {tmt.title}{' '}
              <span className="font-editorial italic font-normal text-2xl">(Treadmill Test)</span>
            </h3>
            <p className="text-base text-[#5D5557] leading-relaxed">{tmt.summary}</p>
            <div className="space-y-2.5 pt-2">
              {tmt.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center justify-between py-2.5 border-b border-[#0B060D]/12 text-sm font-medium text-[#0B060D]"
                >
                  <span>{h}</span>
                  <Check className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>
            <div className="pt-2">
              <a
                href={tmt.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(tmt.route);
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors"
              >
                <span>{tmt.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3F & 3G: HEALTH PACKAGES + DEPARTMENTS */}
      <div className="bg-white py-16 lg:py-24 border-b border-[#E8E3E0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <article className="lg:col-span-6 bg-[#0B060D] text-white p-7 sm:p-10 flex flex-col justify-between space-y-7">
            <div className="space-y-5">
              <span className="text-xs font-semibold text-[#FFE6A7] tabular-nums">
                03F · {pkg.categoryLabel}
              </span>
              <h3 className="font-display text-3xl font-bold tracking-tight">{pkg.title}</h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">{pkg.summary}</p>
              <EditorialImage
                src={pkg.image}
                alt={pkg.imageAlt}
                containerClassName="aspect-[16/10] w-full border border-white/15"
                fallbackTitle={pkg.title}
              />
              <div className="grid grid-cols-2 gap-3 pt-2">
                {pkg.highlights.map((h) => (
                  <p key={h} className="text-xs sm:text-sm text-[#FFE6A7] font-medium">
                    {h}
                  </p>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-white/15">
              <a
                href={pkg.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(pkg.route);
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FFE6A7] transition-colors"
              >
                <span>{pkg.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="lg:col-span-6 bg-[#FAF8F6] border border-[#E8E3E0] p-7 sm:p-10 flex flex-col justify-between space-y-7">
            <div className="space-y-5">
              <span className="text-xs font-semibold text-[#F44708] tabular-nums">
                03G · {dept.categoryLabel}
              </span>
              <h3 className="font-display text-3xl font-bold tracking-tight text-[#0B060D]">
                {dept.title}
              </h3>
              <p className="text-sm sm:text-base text-[#5D5557] leading-relaxed">{dept.summary}</p>
              <EditorialImage
                src={dept.image}
                alt={dept.imageAlt}
                containerClassName="aspect-[16/10] w-full border border-[#E8E3E0]"
                fallbackTitle={dept.title}
              />
              <div className="grid grid-cols-2 gap-3 pt-2">
                {dept.highlights.map((h) => (
                  <p key={h} className="text-xs sm:text-sm text-[#0B060D] font-medium">
                    {h}
                  </p>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-[#E8E3E0]">
              <a
                href={dept.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(dept.route);
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B060D] hover:text-[#F44708] transition-colors"
              >
                <span>{dept.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#F44708]" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
