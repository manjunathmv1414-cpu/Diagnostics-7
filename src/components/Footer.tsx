import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { CENTRE_INFO } from '../data/diagnosticsData';

interface FooterProps {
  navigate: (path: string, prefillService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#0B060D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/12">
          {/* Column 1: Brand Identity & Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                className="font-display text-2xl font-bold tracking-tight text-white inline-flex items-center gap-2.5"
              >
                <span className="inline-block w-3 h-3 bg-[#F44708]" aria-hidden="true" />
                <span>{CENTRE_INFO.name}</span>
              </a>
              <p className="text-sm text-[#FFE6A7] mt-3 font-medium">
                {CENTRE_INFO.tagline}
              </p>
              <p className="text-sm text-white/75 mt-2 leading-relaxed max-w-sm">
                Modern diagnostic testing facilities, preventive health check-up enquiries, and patient-focused clinical consultations in a calm environment.
              </p>
            </div>

            <div className="space-y-3.5 text-sm text-white/85 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
                <p className="leading-relaxed">
                  {CENTRE_INFO.addressLine1}
                  <br />
                  {CENTRE_INFO.addressLine2}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="hover:text-[#FFE6A7] transition-colors tabular-nums"
                >
                  {CENTRE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CENTRE_INFO.email}`}
                  className="hover:text-[#FFE6A7] transition-colors break-all"
                >
                  {CENTRE_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F44708] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1 tabular-nums">
                  {CENTRE_INFO.hours.map((h) => (
                    <p key={h.days} className="text-xs sm:text-sm text-white/80">
                      <span className="text-white font-medium">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation & Services */}
          <div className="lg:col-span-3 sm:grid sm:grid-cols-2 lg:block gap-8 space-y-6 lg:space-y-0">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#FFE6A7] mb-4">
                Quick Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About Us', path: '/about' },
                  { label: 'Blood Labs', path: '/services/blood-labs' },
                  { label: 'Ultrasound', path: '/services/ultrasound' },
                  { label: 'X-Ray', path: '/services/x-ray' },
                  { label: 'ECG', path: '/services/ecg' },
                  { label: 'TMT', path: '/services/tmt' },
                  { label: 'Health Packages', path: '/health-packages' },
                  { label: 'Departments', path: '/departments' },
                  { label: 'Doctor Consultation', path: '/doctor-consultation' },
                  { label: 'Contact Us', path: '/contact' },
                ].map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleLink(e, item.path)}
                      className="hover:text-[#FFE6A7] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Patient Information */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#FFE6A7] mb-4">
              Patient Information
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { label: 'Appointment Enquiry', path: '/book-appointment' },
                { label: 'Patient Information', path: '/patient-information' },
                { label: 'Test Preparation Guide', path: '/test-preparation' },
                { label: 'Report Collection Info', path: '/patient-information#reports' },
                { label: 'Frequently Asked Questions', path: '/faqs' },
                { label: 'Health Articles', path: '/articles' },
                { label: 'Privacy Policy', path: '/privacy-policy' },
                { label: 'Terms & Conditions', path: '/terms-and-conditions' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="hover:text-[#FFE6A7] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location & Direct Access */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-display text-sm font-semibold text-[#FFE6A7]">
              Visit Our Centre
            </h3>
            <div className="border border-white/15 bg-white/[0.03] p-5 space-y-4">
              <div className="bg-diagnostic-grid-dark border border-white/10 p-4 relative overflow-hidden">
                <p className="text-xs text-[#FFE6A7] font-medium">Location Reference</p>
                <p className="text-sm font-semibold text-white mt-1">
                  Meridian Medical Plaza
                </p>
                <p className="text-xs text-white/70 mt-1">
                  Ground & First Floor, Wheelchair Accessible Entry & Dedicated Patient Parking
                </p>
              </div>
              <a
                href={CENTRE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-[#F44708] hover:bg-[#D63C04] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open Google Maps</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CENTRE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 border border-white/25 hover:border-[#FFE6A7] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>WhatsApp Patient Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Quiet Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} {CENTRE_INFO.name}. All rights reserved. Information on this website is intended for general patient guidance and does not replace personalised medical advice.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href="/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy')}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Privacy
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => handleLink(e, '/terms-and-conditions')}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Terms
            </a>
            <a
              href="/book-appointment"
              onClick={(e) => handleLink(e, '/book-appointment')}
              className="text-[#FFE6A7] hover:text-white transition-colors whitespace-nowrap"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
