import React, { useState, useEffect, useCallback } from 'react';
import { Calendar } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeHero } from './components/HomeHero';
import { HomeServiceStories } from './components/HomeServiceStories';
import { HomeJourneyAndPackages } from './components/HomeJourneyAndPackages';
import { HomeTrustAndConversion } from './components/HomeTrustAndConversion';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import {
  AboutPage,
  HealthPackagesPage,
  DepartmentsPage,
  DoctorConsultationPage,
  BookAppointmentPage,
} from './pages/CoreInnerPages';
import {
  PatientInfoPage,
  TestPreparationPage,
  ContactPage,
  FaqsPage,
  ArticlesPage,
  LegalPage,
  NotFoundPage,
} from './pages/InfoAndUtilityPages';
import { ServiceSlug } from './data/diagnosticsData';

const SERVICE_ROUTES: Record<string, ServiceSlug> = {
  '/services/blood-labs': 'blood-labs',
  '/services/ultrasound': 'ultrasound',
  '/services/x-ray': 'x-ray',
  '/services/ecg': 'ecg',
  '/services/tmt': 'tmt',
};

function normalizePath(rawPath: string): { pathname: string; hash: string } {
  const [pathPart, hashPart] = rawPath.split('#');
  const trimmed = pathPart.replace(/\/+$/, '') || '/';
  return { pathname: trimmed, hash: hashPart || '' };
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname).pathname;
    }
    return '/';
  });
  const [selectedService, setSelectedService] = useState<string>('Blood Labs');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  const navigate = useCallback(
    (targetPath: string, prefillService?: string, prefillDate?: string) => {
      if (prefillService) setSelectedService(prefillService);
      if (prefillDate !== undefined) setSelectedDate(prefillDate);

      const { pathname, hash } = normalizePath(targetPath);
      if (typeof window !== 'undefined') {
        const nextUrl = hash ? `${pathname}#${hash}` : pathname;
        if (window.location.pathname + window.location.hash !== nextUrl) {
          window.history.pushState({}, '', nextUrl);
        }
      }
      setCurrentPath(pathname);

      if (hash) {
        requestAnimationFrame(() => {
          const targetEl = document.getElementById(hash);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname).pathname);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingCta(window.scrollY > 520);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleQuickEnquiry = useCallback((service: string, date: string) => {
    setSelectedService(service);
    setSelectedDate(date);
  }, []);

  const scrollToEnquiry = useCallback(
    (serviceLabel?: string) => {
      if (serviceLabel) setSelectedService(serviceLabel);
      const el = document.getElementById('appointment-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/book-appointment', serviceLabel);
      }
    },
    [navigate]
  );

  const renderPage = () => {
    if (currentPath === '/') {
      return (
        <>
          <HomeHero
            navigate={navigate}
            onQuickEnquiry={handleQuickEnquiry}
            scrollToEnquiry={scrollToEnquiry}
          />
          <HomeServiceStories navigate={navigate} />
          <HomeJourneyAndPackages
            navigate={navigate}
            scrollToEnquiry={scrollToEnquiry}
          />
          <HomeTrustAndConversion
            navigate={navigate}
            selectedEnquiryService={selectedService}
            selectedEnquiryDate={selectedDate}
          />
        </>
      );
    }

    if (SERVICE_ROUTES[currentPath]) {
      return <ServiceDetailPage slug={SERVICE_ROUTES[currentPath]} navigate={navigate} />;
    }

    switch (currentPath) {
      case '/about':
        return <AboutPage navigate={navigate} />;
      case '/health-packages':
        return <HealthPackagesPage navigate={navigate} />;
      case '/departments':
        return <DepartmentsPage navigate={navigate} />;
      case '/doctor-consultation':
        return <DoctorConsultationPage navigate={navigate} />;
      case '/book-appointment':
        return (
          <BookAppointmentPage
            defaultService={selectedService}
            defaultDate={selectedDate}
          />
        );
      case '/patient-information':
        return <PatientInfoPage navigate={navigate} />;
      case '/test-preparation':
        return <TestPreparationPage navigate={navigate} />;
      case '/contact':
        return <ContactPage navigate={navigate} />;
      case '/faqs':
        return <FaqsPage navigate={navigate} />;
      case '/articles':
        return <ArticlesPage navigate={navigate} />;
      case '/privacy-policy':
        return <LegalPage type="privacy" />;
      case '/terms-and-conditions':
        return <LegalPage type="terms" />;
      default:
        return <NotFoundPage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B060D]">
      <Navbar currentPath={currentPath} navigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer navigate={navigate} />

      {/* Subtle Floating Appointment CTA (desktop/tablet, hides on booking page to stay uncluttered & respects mobile 15% cap) */}
      {showFloatingCta && currentPath !== '/book-appointment' && (
        <div className="fixed bottom-5 right-5 z-30 hidden sm:block">
          <button
            type="button"
            onClick={() => scrollToEnquiry()}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#F44708] hover:bg-[#D63C04] shadow-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </button>
        </div>
      )}
    </div>
  );
}
