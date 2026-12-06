import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, MapPin, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { CENTRE_INFO } from '../data/diagnosticsData';

interface AppointmentEnquiryFormProps {
  defaultService?: string;
  defaultDate?: string;
  variant?: 'dark' | 'light';
  compact?: boolean;
}

const SERVICE_OPTIONS = [
  'Blood Labs',
  'Ultrasound',
  'X-Ray',
  'ECG',
  'TMT (Treadmill Test)',
  'Health Packages',
  'Departments & Doctor Consultation',
  'General Diagnostic Enquiry',
];

export const AppointmentEnquiryForm: React.FC<AppointmentEnquiryFormProps> = ({
  defaultService = '',
  defaultDate = '',
  variant = 'dark',
  compact = false,
}) => {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService || 'Blood Labs');
  const [preferredDate, setPreferredDate] = useState(defaultDate);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      const match = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === defaultService.toLowerCase() || opt.toLowerCase().includes(defaultService.toLowerCase())
      );
      if (match) setService(match);
    }
  }, [defaultService]);

  useEffect(() => {
    if (defaultDate) {
      setPreferredDate(defaultDate);
    }
  }, [defaultDate]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanDigits = mobile.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!service) {
      nextErrors.service = 'Please select a diagnostic service.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refNumber = `VD-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedRef(refNumber);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setMobile('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const isDark = variant === 'dark';
  const labelClass = isDark
    ? 'block text-xs font-medium text-[#FFE6A7] mb-1.5'
    : 'block text-xs font-medium text-[#0B060D] mb-1.5';
  const inputClass = isDark
    ? 'w-full px-3.5 py-2.5 text-sm bg-white/[0.06] border border-white/20 text-white placeholder:text-white/40 focus:border-[#F44708] transition-colors'
    : 'w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8D1CD] text-[#0B060D] placeholder:text-[#5D5557]/60 focus:border-[#F44708] transition-colors';
  const selectOptionClass = isDark ? 'bg-[#0B060D] text-white' : 'bg-white text-[#0B060D]';

  const todayIso = new Date().toISOString().split('T')[0];

  if (submittedRef) {
    return (
      <div
        className={`p-6 sm:p-8 border ${
          isDark
            ? 'bg-white/[0.04] border-[#FFE6A7]/35 text-white'
            : 'bg-[#FFF7E2] border-[#E8D5A3] text-[#0B060D]'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#F44708] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-3">
            <h3 className="font-display text-xl font-bold">
              Appointment Enquiry Received
            </h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-white/85' : 'text-[#5D5557]'}`}>
              Thank you, <span className={isDark ? 'text-white font-semibold' : 'text-[#0B060D] font-semibold'}>{fullName}</span>. Your request for{' '}
              <span className={isDark ? 'text-[#FFE6A7] font-medium' : 'text-[#0B060D] font-semibold'}>{service}</span> on{' '}
              <span className="tabular-nums font-medium">{preferredDate}</span> has been logged under reference{' '}
              <span className="tabular-nums font-semibold">{submittedRef}</span>.
            </p>
            <p className={`text-xs leading-relaxed border-t pt-3 ${isDark ? 'border-white/15 text-[#FFE6A7]' : 'border-[#E8D5A3] text-[#0B060D]'}`}>
              Important notice: Submitting this enquiry does not automatically confirm an appointment. Our patient coordination desk will contact you via phone or email to confirm slot availability, applicable fees, and any preparation requirements.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold bg-[#F44708] text-white hover:bg-[#D63C04] transition-colors cursor-pointer"
              >
                Submit Another Enquiry
              </button>
              <a
                href={CENTRE_INFO.phoneHref}
                className={`px-4 py-2 text-xs font-semibold border transition-colors ${
                  isDark
                    ? 'border-white/25 text-white hover:border-[#FFE6A7]'
                    : 'border-[#0B060D] text-[#0B060D] hover:bg-white'
                }`}
              >
                Call Desk Directly
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
          <div>
            <label htmlFor={`name-${variant}`} className={labelClass}>
              Full Name <span className="text-[#F44708]">*</span>
            </label>
            <input
              id={`name-${variant}`}
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter patient full name"
              className={inputClass}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-[#F44708] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`mobile-${variant}`} className={labelClass}>
              Mobile Number <span className="text-[#F44708]">*</span>
            </label>
            <input
              id={`mobile-${variant}`}
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className={`${inputClass} tabular-nums`}
              aria-invalid={Boolean(errors.mobile)}
            />
            {errors.mobile && (
              <p className="mt-1 text-xs text-[#F44708] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-3'} gap-4`}>
          <div>
            <label htmlFor={`email-${variant}`} className={labelClass}>
              Email Address <span className="text-[#F44708]">*</span>
            </label>
            <input
              id={`email-${variant}`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className={inputClass}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[#F44708] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`service-${variant}`} className={labelClass}>
              Select Diagnostic Service <span className="text-[#F44708]">*</span>
            </label>
            <select
              id={`service-${variant}`}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClass}
              aria-invalid={Boolean(errors.service)}
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option} className={selectOptionClass}>
                  {option}
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="mt-1 text-xs text-[#F44708]">{errors.service}</p>
            )}
          </div>

          <div>
            <label htmlFor={`date-${variant}`} className={labelClass}>
              Preferred Appointment Date <span className="text-[#F44708]">*</span>
            </label>
            <div className="relative">
              <input
                id={`date-${variant}`}
                type="date"
                min={todayIso}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className={`${inputClass} tabular-nums`}
                aria-invalid={Boolean(errors.preferredDate)}
              />
            </div>
            {errors.preferredDate && (
              <p className="mt-1 text-xs text-[#F44708] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.preferredDate}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor={`message-${variant}`} className={labelClass}>
            Message / Specific Test Notes (Optional)
          </label>
          <textarea
            id={`message-${variant}`}
            rows={compact ? 2 : 3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share physician requisition details, preferred time window, or preparation questions..."
            className={inputClass}
          />
        </div>

        <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#F44708] hover:bg-[#D63C04] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Submit Appointment Request</span>
          </button>
          <p className={`text-xs leading-relaxed max-w-md ${isDark ? 'text-white/70' : 'text-[#5D5557]'}`}>
            Submitting an enquiry does not confirm an appointment until our centre responds to verify slot availability and test preparation.
          </p>
        </div>
      </form>

      {/* Alternative Contact Options */}
      <div
        className={`pt-5 border-t grid grid-cols-1 sm:grid-cols-3 gap-3 ${
          isDark ? 'border-white/15' : 'border-[#E8E3E0]'
        }`}
      >
        <a
          href={CENTRE_INFO.phoneHref}
          className={`flex items-center justify-center gap-2.5 px-4 py-3 text-xs sm:text-sm font-medium border transition-colors ${
            isDark
              ? 'border-white/20 text-white hover:border-[#FFE6A7] hover:text-[#FFE6A7]'
              : 'border-[#E8E3E0] text-[#0B060D] hover:border-[#0B060D]'
          }`}
        >
          <Phone className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Call Now</span>
        </a>
        <a
          href={CENTRE_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2.5 px-4 py-3 text-xs sm:text-sm font-medium border transition-colors ${
            isDark
              ? 'border-white/20 text-white hover:border-[#FFE6A7] hover:text-[#FFE6A7]'
              : 'border-[#E8E3E0] text-[#0B060D] hover:border-[#0B060D]'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">WhatsApp Enquiry</span>
        </a>
        <a
          href={CENTRE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2.5 px-4 py-3 text-xs sm:text-sm font-medium border transition-colors ${
            isDark
              ? 'border-white/20 text-white hover:border-[#FFE6A7] hover:text-[#FFE6A7]'
              : 'border-[#E8E3E0] text-[#0B060D] hover:border-[#0B060D]'
          }`}
        >
          <MapPin className="w-4 h-4 text-[#F44708] shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Get Directions</span>
        </a>
      </div>
    </div>
  );
};
