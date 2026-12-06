import heroSpecialistImg from '../assets/images/hero_diagnostic_specialist_1795433705019.jpg';
import bloodLabImg from '../assets/images/service_blood_lab_1795433705471.jpg';
import ultrasoundImg from '../assets/images/service_ultrasound_1795433710938.jpg';
import xrayImg from '../assets/images/service_xray_radiology_1795433707419.jpg';
import ecgImg from '../assets/images/service_ecg_cardiac_1795433705709.jpg';
import tmtImg from '../assets/images/service_tmt_treadmill_1795433704785.jpg';
import healthPackagesImg from '../assets/images/service_health_packages_1795433704996.jpg';
import doctorConsultationImg from '../assets/images/service_doctor_consultation_1795433704979.jpg';

export const IMAGES = {
  heroSpecialist: heroSpecialistImg,
  bloodLab: bloodLabImg,
  ultrasound: ultrasoundImg,
  xray: xrayImg,
  ecg: ecgImg,
  tmt: tmtImg,
  healthPackages: healthPackagesImg,
  doctorConsultation: doctorConsultationImg,
} as const;

export const CENTRE_INFO = {
  name: 'Veyra Diagnostics',
  tagline: 'Your Health. Our Priority.',
  addressLine1: '420 Meridian Medical Plaza, Ground & First Floor',
  addressLine2: 'Brookfield Health District, Central Avenue 560037',
  fullAddress: '420 Meridian Medical Plaza, Ground & First Floor, Brookfield Health District, Central Avenue 560037',
  phoneDisplay: '+91 80 4120 7890',
  phoneHref: 'tel:+918041207890',
  whatsappHref: 'https://wa.me/918041207890?text=Hello%20Veyra%20Diagnostics%2C%20I%20would%20like%20to%20enquire%20about%20a%20diagnostic%20appointment.',
  email: 'appointments@veyradiagnostics.com',
  mapsUrl: 'https://maps.google.com/?q=Veyra+Diagnostics+Meridian+Medical+Plaza',
  hours: [
    { days: 'Monday – Saturday', time: '07:00 AM – 08:30 PM' },
    { days: 'Sunday (Sample Collection & Essential Scans)', time: '07:30 AM – 02:00 PM' },
  ],
};

export type ServiceSlug =
  | 'blood-labs'
  | 'ultrasound'
  | 'x-ray'
  | 'ecg'
  | 'tmt'
  | 'health-packages'
  | 'departments';

export interface DiagnosticService {
  slug: ServiceSlug;
  route: string;
  index: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  summary: string;
  heroIntro: string;
  highlights: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  procedureOverview: string;
  procedureSteps: { step: string; detail: string }[];
  preparationGuidance: string[];
  availableScope: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: ServiceSlug[];
}

export const DIAGNOSTIC_SERVICES: DiagnosticService[] = [
  {
    slug: 'blood-labs',
    route: '/services/blood-labs',
    index: '01',
    title: 'Blood Labs',
    shortTitle: 'Blood Labs',
    categoryLabel: 'Clinical Pathology',
    summary:
      'Access laboratory testing services designed to support routine health assessments and medical investigations.',
    heroIntro:
      'Structured sample collection and clinical laboratory analysis built around clear preparation guidance, careful handling, and reliable reporting for everyday wellness checks and physician-requested investigations.',
    highlights: [
      'Laboratory testing services',
      'Routine blood investigations',
      'Preventive health testing',
      'Test-related patient guidance',
    ],
    ctaLabel: 'Explore Blood Lab Services',
    image: IMAGES.bloodLab,
    imageAlt: 'Clinical laboratory technologist organizing labeled blood sample tubes in a modern pathology lab',
    procedureOverview:
      'When you arrive for a blood test, our front-desk team verifies your test requisition or enquiry details and confirms any fasting or timing requirements. A trained phlebotomist collects the required sample in a calm, hygienic collection bay, labels it clearly in your presence, and shares expected report collection details before you leave.',
    procedureSteps: [
      {
        step: 'Registration & Test Verification',
        detail: 'Present your doctor prescription or selected investigation details so our staff can confirm the exact assays requested.',
      },
      {
        step: 'Comfortable Sample Collection',
        detail: 'Single-use sterile collection materials are used by trained phlebotomy staff in a quiet seated bay.',
      },
      {
        step: 'Laboratory Processing & Verification',
        detail: 'Samples move directly to our laboratory workflow for analysis and review prior to report release.',
      },
      {
        step: 'Report Access',
        detail: 'Receive your diagnostic report through our available in-centre collection desk or authorised digital sharing.',
      },
    ],
    preparationGuidance: [
      'Fasting requirements depend on the specific tests requested (for example, lipid or glucose profiles often require fasting, while many routine counts do not).',
      'Confirm fasting duration and morning medication timing with your referring doctor or our patient desk before your visit.',
      'Stay comfortably hydrated with plain water unless specifically advised otherwise.',
      'Bring prior lab reports if you are monitoring ongoing values over time.',
    ],
    availableScope: [
      'Routine complete blood investigations',
      'Metabolic, glucose, and lipid evaluations',
      'Thyroid, liver, and kidney function panels',
      'Vitamin and nutritional baseline testing',
      'Preventive screening laboratory profiles',
      'Physician-prescribed follow-up blood work',
    ],
    faqs: [
      {
        question: 'Do I need to fast before every blood test?',
        answer:
          'No. Fasting depends on the exact panel requested. Our coordination team will inform you when confirming your appointment whether fasting is needed for your tests.',
      },
      {
        question: 'Can I walk in or should I request an appointment first?',
        answer:
          'Submitting an appointment enquiry in advance helps us confirm test availability, advise on preparation, and reduce your waiting time at the centre.',
      },
      {
        question: 'How will I know when my blood lab report is ready?',
        answer:
          'Before you leave the collection area, our desk provides the expected report timeline and explains how to collect or receive your report.',
      },
    ],
    relatedSlugs: ['health-packages', 'ultrasound', 'ecg'],
  },
  {
    slug: 'ultrasound',
    route: '/services/ultrasound',
    index: '02',
    title: 'Ultrasound',
    shortTitle: 'Ultrasound',
    categoryLabel: 'Diagnostic Sonography',
    summary:
      'Ultrasound imaging helps healthcare professionals examine internal structures using sound-wave technology.',
    heroIntro:
      'Radiation-free diagnostic sonography conducted in a calm, private examination suite, supported by clear pre-scan instructions and attentive clinical guidance throughout your visit.',
    highlights: [
      'Ultrasound imaging services',
      'Patient preparation information',
      'Examination guidance',
      'Diagnostic imaging support',
    ],
    ctaLabel: 'Explore Ultrasound Services',
    image: IMAGES.ultrasound,
    imageAlt: 'Sonographer adjusting an ultrasound console inside a calm, modern diagnostic examination suite',
    procedureOverview:
      'During an ultrasound examination, a water-based gel is applied over the area being studied so the handheld transducer can transmit and receive sound waves cleanly. The clinician reviews real-time images on screen and compiles a structured report for your referring doctor.',
    procedureSteps: [
      {
        step: 'Pre-Scan Check-In',
        detail: 'Our imaging desk verifies your referral note and confirms whether preparation steps such as hydration or fasting were followed.',
      },
      {
        step: 'Private Examination Setup',
        detail: 'You are escorted to a quiet, private ultrasound suite with comfortable positioning support.',
      },
      {
        step: 'Sound-Wave Imaging',
        detail: 'The specialist performs a gentle external scan, explaining positioning changes clearly as needed.',
      },
      {
        step: 'Clinical Reporting',
        detail: 'Findings are documented systematically and shared via our standard report collection process.',
      },
    ],
    preparationGuidance: [
      'Preparation varies by the region being examined—abdominal studies frequently require short-term fasting, whereas pelvic studies often require a comfortably full bladder.',
      'Wear loose, two-piece clothing that allows convenient access to the examination area.',
      'Carry your doctor’s requisition slip and any previous ultrasound or imaging records for comparison.',
      'Always follow the specific preparation instructions confirmed by our centre when your appointment is scheduled.',
    ],
    availableScope: [
      'Abdominal and pelvic ultrasound imaging',
      'Kidney, ureter, and bladder (KUB) studies',
      'Thyroid and superficial soft-tissue scans',
      'Obstetric and follow-up ultrasound enquiries (subject to scheduling)',
      'Doppler imaging evaluations where clinically indicated',
      'Pre-scan guidance and physician referral coordination',
    ],
    faqs: [
      {
        question: 'How should I prepare for my ultrasound scan?',
        answer:
          'Preparation depends entirely on the type of ultrasound ordered. When our team confirms your appointment, we provide clear, test-specific instructions.',
      },
      {
        question: 'Is an ultrasound examination painful?',
        answer:
          'Ultrasound is a non-invasive sound-wave examination. Most patients experience only mild pressure from the transducer and the cool feel of the acoustic gel.',
      },
      {
        question: 'Should I bring my previous scan reports?',
        answer:
          'Yes. Bringing prior imaging reports helps the reviewing specialist compare changes accurately.',
      },
    ],
    relatedSlugs: ['x-ray', 'blood-labs', 'departments'],
  },
  {
    slug: 'x-ray',
    route: '/services/x-ray',
    index: '03',
    title: 'X-Ray',
    shortTitle: 'X-Ray',
    categoryLabel: 'Diagnostic Radiology',
    summary:
      'X-ray imaging provides medical professionals with images that support the assessment of bones and selected internal structures.',
    heroIntro:
      'Structured radiographic imaging designed for swift patient positioning, clear clinical instructions, and dependable diagnostic images for orthopaedic, chest, and general medical evaluation.',
    highlights: [
      'Digital X-ray services, where available',
      'Imaging appointments',
      'Patient preparation guidance',
      'Imaging support',
    ],
    ctaLabel: 'Explore X-Ray Services',
    image: IMAGES.xray,
    imageAlt: 'Radiographer standing beside a modern ceiling-suspended X-ray unit and imaging table in a bright radiology room',
    procedureOverview:
      'X-ray examinations are typically brief and straightforward. Our radiology technician guides you into the exact posture required for the requested view, asks you to remain still for a few seconds during image capture, and confirms image clarity before concluding your session.',
    procedureSteps: [
      {
        step: 'Referral Verification',
        detail: 'Our team reviews your physician’s requested X-ray views and confirms any safety precautions.',
      },
      {
        step: 'Preparation & Positioning',
        detail: 'You may be asked to remove metallic jewellery, watches, or accessories around the region being imaged.',
      },
      {
        step: 'Image Acquisition',
        detail: 'The radiographer positions the imaging panel carefully and captures the required views in moments.',
      },
      {
        step: 'Radiology Report & Film/Digital Copy',
        detail: 'Images are reviewed and made ready alongside your diagnostic report per centre turnaround guidelines.',
      },
    ],
    preparationGuidance: [
      'Most routine X-ray studies do not require fasting, though specific views may have individual instructions.',
      'Please inform the radiographer prior to the examination if there is any possibility of pregnancy.',
      'Avoid wearing clothing with dense metallic zippers, buttons, or clasps over the region being imaged.',
      'Bring your doctor’s requisition and any earlier X-ray films for comparison.',
    ],
    availableScope: [
      'Chest radiography',
      'Musculoskeletal, joint, and limb X-ray studies',
      'Spine and posture radiographic views',
      'Abdominal and sinus views as requested by physicians',
      'Pre-employment and routine check-up X-ray support',
      'Dedicated patient positioning assistance',
    ],
    faqs: [
      {
        question: 'Do I need a prescription or referral for an X-ray?',
        answer:
          'Carrying a doctor’s prescription ensures the exact anatomical views needed for your evaluation are captured. Contact our desk if you need consultation guidance first.',
      },
      {
        question: 'How long does a standard X-ray visit take?',
        answer:
          'The imaging capture itself usually takes only a few minutes, though total visit time depends on the number of views requested and scheduling.',
      },
      {
        question: 'What should I wear for an X-ray appointment?',
        answer:
          'Comfortable, metal-free clothing is ideal. Changing gowns are provided whenever needed for clear imaging.',
      },
    ],
    relatedSlugs: ['ultrasound', 'ecg', 'departments'],
  },
  {
    slug: 'ecg',
    route: '/services/ecg',
    index: '04',
    title: 'ECG',
    shortTitle: 'ECG',
    categoryLabel: 'Cardiac Diagnostics',
    summary:
      'ECG testing records the electrical activity of the heart and supports medical evaluation.',
    heroIntro:
      'Calm, patient-friendly electrocardiogram testing that captures your heart’s electrical rhythm cleanly, supporting routine health check-ups, pre-procedure evaluations, and physician consultations.',
    highlights: [
      'Electrocardiogram testing',
      'Heart rhythm recording',
      'Test preparation guidance',
      'Patient-friendly testing experience',
    ],
    ctaLabel: 'Explore ECG Services',
    image: IMAGES.ecg,
    imageAlt: 'Cardiac technician beside a 12-lead ECG machine and comfortable patient chair in a sunlit room',
    procedureOverview:
      'An electrocardiogram (ECG) is a quick, non-invasive test. While you rest comfortably, small adhesive sensors are placed on the chest, wrists, and ankles to record the heart’s electrical signals for a few moments. No electricity is passed into the body.',
    procedureSteps: [
      {
        step: 'Calm Arrival & Brief Rest',
        detail: 'Take a few minutes to relax before recording so your resting heart rhythm can be captured naturally.',
      },
      {
        step: 'Sensor Placement',
        detail: 'A trained technician gently applies disposable ECG electrodes in a private room.',
      },
      {
        step: 'Waveform Recording',
        detail: 'You lie still and breathe normally for less than a minute while the electrical tracing is recorded.',
      },
      {
        step: 'Tracing Review & Report',
        detail: 'Your ECG tracing is prepared for physician review and provided through our reporting desk.',
      },
    ],
    preparationGuidance: [
      'Avoid applying oily skin lotions or creams to the chest, arms, or lower legs before your test so sensors adhere cleanly.',
      'Wear comfortable two-piece clothing with easy access to the upper chest and ankles.',
      'Avoid heavy physical exertion or caffeine immediately before a resting ECG unless otherwise advised.',
      'Bring a list of your regular medications and any previous ECG tracings.',
    ],
    availableScope: [
      'Resting 12-lead electrocardiogram recording',
      'Routine preventive cardiac rhythm checks',
      'Pre-operative and physician-referred ECG testing',
      'Baseline ECG prior to treadmill testing (TMT)',
      'Private, calm cardiac testing environment',
      'Structured tracing output for specialist review',
    ],
    faqs: [
      {
        question: 'Is an ECG test safe and comfortable?',
        answer:
          'Yes. An ECG only records the natural electrical signals produced by your heart. It is non-invasive and painless.',
      },
      {
        question: 'Do I need to fast before an ECG?',
        answer:
          'Fasting is generally not required for a standalone resting ECG, unless you are combining it with fasting blood tests on the same morning.',
      },
      {
        question: 'Can I book an ECG together with a doctor consultation?',
        answer:
          'Yes. Mention your preference when submitting an enquiry and our team will coordinate available diagnostic and consultation slots.',
      },
    ],
    relatedSlugs: ['tmt', 'health-packages', 'departments'],
  },
  {
    slug: 'tmt',
    route: '/services/tmt',
    index: '05',
    title: 'TMT',
    shortTitle: 'TMT',
    categoryLabel: 'Exercise Stress Testing',
    summary:
      'Treadmill testing records heart activity during controlled physical exercise as part of a medical assessment.',
    heroIntro:
      'Supervised cardiac treadmill testing (TMT) conducted with continuous ECG and blood pressure monitoring, structured preparation instructions, and step-by-step clinical oversight.',
    highlights: [
      'Treadmill testing',
      'Supervised test environment',
      'Appointment guidance',
      'Patient preparation information',
    ],
    ctaLabel: 'Explore TMT Services',
    image: IMAGES.tmt,
    imageAlt: 'Adult patient walking on a medical diagnostic treadmill under supervision of a technician monitoring ECG readouts',
    procedureOverview:
      'A Treadmill Test (TMT) evaluates how your heart responds to gradually increasing physical activity. After recording a baseline resting ECG and blood pressure, you walk on a medical treadmill under clinical supervision while your heart rhythm and comfort are monitored continuously, followed by a brief supervised recovery phase.',
    procedureSteps: [
      {
        step: 'Baseline Check & Resting ECG',
        detail: 'The team confirms your referral, checks resting blood pressure, and records a baseline ECG.',
      },
      {
        step: 'Gradual Supervised Walking',
        detail: 'Treadmill speed and incline increase gently in structured stages while ECG and blood pressure are tracked.',
      },
      {
        step: 'Active Clinical Monitoring',
        detail: 'You are encouraged to communicate immediately if you feel fatigue, dizziness, or discomfort at any point.',
      },
      {
        step: 'Recovery & Post-Test Observation',
        detail: 'Heart rate and blood pressure are monitored as they settle before your report preparation is initiated.',
      },
    ],
    preparationGuidance: [
      'Wear comfortable athletic or walking shoes with good grip and breathable two-piece clothing.',
      'Avoid heavy meals, caffeine, or smoking for a few hours prior to the test—exact fasting/meal timing will be confirmed during appointment booking.',
      'Do NOT stop or alter prescribed heart or blood pressure medications without explicit instructions from your referring doctor.',
      'Carry your doctor’s requisition, medication list, and prior cardiac reports.',
    ],
    availableScope: [
      'Supervised diagnostic treadmill stress testing',
      'Baseline resting and recovery ECG monitoring',
      'Periodic blood pressure tracking during exercise stages',
      'Dedicated appointment scheduling with preparation call',
      'Clinical supervision throughout testing and cool-down',
      'Comprehensive reporting for physician consultation',
    ],
    faqs: [
      {
        question: 'What should I wear for a Treadmill Test (TMT)?',
        answer:
          'Wear comfortable, well-fitted walking or sports shoes and loose two-piece clothing suitable for brisk walking and ECG electrode placement.',
      },
      {
        question: 'Should I pause my regular medicines before a TMT?',
        answer:
          'Never adjust prescription medications on your own. Please ask your referring physician whether any specific medicine should be taken or paused before your TMT.',
      },
      {
        question: 'Is a doctor or trained clinician present during TMT?',
        answer:
          'Yes. Treadmill testing is conducted in a supervised clinical environment with continuous monitoring from start through recovery.',
      },
    ],
    relatedSlugs: ['ecg', 'health-packages', 'departments'],
  },
  {
    slug: 'health-packages',
    route: '/health-packages',
    index: '06',
    title: 'Health Packages',
    shortTitle: 'Health Packages',
    categoryLabel: 'Preventive Care',
    summary:
      'Explore health check-up packages designed to support routine health monitoring and preventive care.',
    heroIntro:
      'Thoughtfully grouped diagnostic check-up pathways that combine laboratory investigations, cardiac screening, and imaging where appropriate—guided by patient coordinators who help you confirm what fits your needs.',
    highlights: [
      'Preventive health check-ups',
      'Routine health assessments',
      'Package information',
      'Appointment assistance',
    ],
    ctaLabel: 'View Health Packages',
    image: IMAGES.healthPackages,
    imageAlt: 'Care coordinator reviewing a diagnostic health check-up report folder with a smiling patient',
    procedureOverview:
      'Preventive health packages streamline multiple investigations into one organised morning visit. Upon enquiry, our patient desk shares current centre-verified package inclusions, preparation requirements, and fee details so you can book with complete clarity.',
    procedureSteps: [
      {
        step: 'Package Enquiry & Guidance',
        detail: 'Share your age group or screening goal so our desk can provide verified package details and current fees.',
      },
      {
        step: 'Pre-Visit Preparation Checklist',
        detail: 'Receive clear instructions regarding fasting hours, hydration, and appointment timing.',
      },
      {
        step: 'Coordinated Single-Visit Testing',
        detail: 'Complete blood collection, imaging, or cardiac checks in a planned sequence with minimal wait.',
      },
      {
        step: 'Organised Report & Optional Consultation',
        detail: 'Receive your consolidated diagnostic folder and schedule a physician review if desired.',
      },
    ],
    preparationGuidance: [
      'Many health check-up packages include fasting blood investigations; exact fasting windows are shared when your appointment is confirmed.',
      'Bring previous annual health reports to help your doctor track long-term trends.',
      'Wear comfortable clothing if your chosen package includes ECG, ultrasound, or X-ray evaluations.',
    ],
    availableScope: [
      'Routine preventive health screening enquiries',
      'Comprehensive adult wellness check-up pathways',
      'Cardiac-focused diagnostic check-up enquiries',
      'Senior citizen routine health monitoring support',
      'Coordinated morning appointment scheduling',
      'Optional follow-up doctor consultation booking',
    ],
    faqs: [
      {
        question: 'How do I know which health check-up package is right for me?',
        answer:
          'Submit a package enquiry or call our patient desk. We share the exact list of tests included in each available package and recommend discussing personal screening needs with a doctor.',
      },
      {
        question: 'Are package fees available before booking?',
        answer:
          'Yes. Our coordination team provides current, verified package fees and exact test inclusions when responding to your enquiry.',
      },
    ],
    relatedSlugs: ['blood-labs', 'ecg', 'departments'],
  },
  {
    slug: 'departments',
    route: '/departments',
    index: '07',
    title: 'Departments & Doctor Consultation',
    shortTitle: 'Departments & Consults',
    categoryLabel: 'Clinical Guidance',
    summary:
      'Find relevant medical departments and consultation services to help you take the next step in managing your healthcare needs.',
    heroIntro:
      'Bridging diagnostic clarity and clinical direction. Connect with our available medical departments and schedule doctor consultations to discuss symptoms, diagnostic requisitions, or completed reports.',
    highlights: [
      'Available medical departments',
      'Doctor consultation information',
      'Appointment scheduling',
      'Patient guidance',
    ],
    ctaLabel: 'Explore Departments',
    image: IMAGES.doctorConsultation,
    imageAlt: 'Attentive doctor speaking warmly with a patient across a contemporary oak desk in a bright consultation room',
    procedureOverview:
      'Whether you need clinical guidance on which diagnostic tests to undergo or want a qualified physician to walk through your completed reports, our consultation desk helps match you with the appropriate department and confirmed visiting hours.',
    procedureSteps: [
      {
        step: 'Select Relevant Department',
        detail: 'Browse our diagnostic and clinical departments to identify the appropriate area of care.',
      },
      {
        step: 'Enquire on Doctor Availability',
        detail: 'Submit a consultation request so our desk can confirm upcoming available appointment slots.',
      },
      {
        step: 'In-Person Clinical Review',
        detail: 'Meet the doctor in a calm consultation room with your medical history and reports.',
      },
      {
        step: 'Coordinated Next Steps',
        detail: 'Proceed seamlessly to any recommended diagnostic tests or follow-up planning.',
      },
    ],
    preparationGuidance: [
      'Carry recent diagnostic reports, discharge summaries, and a current list of medications.',
      'Note down key questions or symptoms you wish to discuss during the consultation.',
      'Arrive 10–15 minutes ahead of your confirmed appointment time for smooth registration.',
    ],
    availableScope: [
      'Internal Medicine & Preventive Care Consultations',
      'Cardiac Diagnostics & ECG/TMT Evaluation Support',
      'Radiology & Ultrasound Reporting Support',
      'Pathology & Laboratory Medicine Oversight',
      'Post-Report Health Check-Up Review Appointments',
    ],
    faqs: [
      {
        question: 'Can I book a doctor consultation to review reports done at Veyra Diagnostics?',
        answer:
          'Yes. Our team can coordinate a post-report consultation with an available physician once your diagnostic results are ready.',
      },
      {
        question: 'Are consultation slots confirmed immediately online?',
        answer:
          'Online enquiries initiate your request; our patient desk confirms exact doctor availability and slot timings by phone or message.',
      },
    ],
    relatedSlugs: ['health-packages', 'blood-labs', 'tmt'],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Choose Your Service',
    description: 'Explore available diagnostic tests, imaging suites, health packages, and healthcare services.',
  },
  {
    number: '02',
    title: 'Book Your Appointment',
    description: 'Submit an appointment request online or connect with our patient desk by phone or WhatsApp.',
  },
  {
    number: '03',
    title: 'Visit the Diagnostic Centre',
    description: 'Arrive at your confirmed slot and receive attentive assistance from our patient support team.',
  },
  {
    number: '04',
    title: 'Complete Your Test',
    description: 'Undergo your investigation calmly following clear guidance from our clinical healthcare team.',
  },
  {
    number: '05',
    title: 'Receive Your Report',
    description: 'Access your diagnostic report through our available collection desk or verified delivery process.',
  },
];

export const FACILITY_SPACES = [
  {
    id: 'lab',
    label: 'Clinical Laboratory',
    caption: 'Dedicated phlebotomy bays and organised sample processing benches for routine and specialised blood investigations.',
    image: IMAGES.bloodLab,
    serviceRoute: '/services/blood-labs',
  },
  {
    id: 'ultrasound',
    label: 'Ultrasound Examination Suite',
    caption: 'Quiet, private sound-wave imaging rooms designed for patient comfort and focused clinical study.',
    image: IMAGES.ultrasound,
    serviceRoute: '/services/ultrasound',
  },
  {
    id: 'xray',
    label: 'X-Ray Imaging Room',
    caption: 'Purpose-built radiology room enabling smooth positioning and clear radiographic capture.',
    image: IMAGES.xray,
    serviceRoute: '/services/x-ray',
  },
  {
    id: 'ecg',
    label: 'ECG Testing Setup',
    caption: 'Restful cardiac monitoring room with supportive seating and calm preparation space.',
    image: IMAGES.ecg,
    serviceRoute: '/services/ecg',
  },
  {
    id: 'tmt',
    label: 'TMT Testing Environment',
    caption: 'Well-ventilated cardiac treadmill suite equipped for continuous supervised exercise monitoring.',
    image: IMAGES.tmt,
    serviceRoute: '/services/tmt',
  },
  {
    id: 'consultation',
    label: 'Patient Consultation Space',
    caption: 'Warm, private clinical rooms for unhurried doctor consultations and report walkthroughs.',
    image: IMAGES.doctorConsultation,
    serviceRoute: '/doctor-consultation',
  },
];

export interface HealthPackageOption {
  id: string;
  name: string;
  featured?: boolean;
  audience: string;
  purpose: string;
  includedCategories: string[];
  preparationNote: string;
  feeNote: string;
}

export const HEALTH_PACKAGES: HealthPackageOption[] = [
  {
    id: 'essential-preventive',
    name: 'Essential Routine Check-Up Enquiry',
    audience: 'Adults seeking an annual preventive health baseline',
    purpose: 'Combines foundational blood investigations and vital parameter checks to support routine health monitoring.',
    includedCategories: [
      'Routine blood count & glucose screening',
      'Basic organ function blood markers',
      'Blood pressure & clinical intake',
      'Report handover & guidance',
    ],
    preparationNote: 'Fasting window confirmed upon booking based on exact selected laboratory markers.',
    feeNote: 'Current fee & exact test sheet shared by centre on enquiry',
  },
  {
    id: 'comprehensive-wellness',
    name: 'Comprehensive Preventive Package Enquiry',
    featured: true,
    audience: 'Individuals prioritising multi-system preventive screening',
    purpose: 'Brings together broader blood laboratory panels, resting ECG, and imaging options in a single coordinated morning visit.',
    includedCategories: [
      'Extended metabolic, thyroid, liver & kidney blood work',
      'Resting 12-lead ECG rhythm recording',
      'Selected ultrasound or X-ray imaging (as included)',
      'Optional physician report review scheduling',
    ],
    preparationNote: 'Typically scheduled in morning slots; specific fasting and hydration instructions are provided upon confirmation.',
    feeNote: 'Verified package inclusions & current fee shared upon request',
  },
  {
    id: 'cardiac-wellness',
    name: 'Cardiac Screening Check-Up Enquiry',
    audience: 'Adults advised routine heart rhythm and exercise assessment',
    purpose: 'Focuses on cardiovascular risk blood markers paired with resting ECG and supervised TMT where clinically suitable.',
    includedCategories: [
      'Lipid & glucose laboratory investigations',
      'Resting ECG evaluation',
      'Treadmill Test (TMT) suitability & scheduling',
      'Consultation enquiry for report discussion',
    ],
    preparationNote: 'Comfortable walking footwear advised if TMT is scheduled; medication guidance should be confirmed with your physician.',
    feeNote: 'Exact test list & current fee confirmed by patient desk',
  },
  {
    id: 'senior-care',
    name: 'Senior Health Monitoring Enquiry',
    audience: 'Older adults tracking ongoing preventive wellness parameters',
    purpose: 'Structured, patient-assisted morning assessment prioritising comfort, reduced waiting time, and clear reporting.',
    includedCategories: [
      'Routine metabolic & organ-health blood panels',
      'Resting ECG check',
      'Assisted navigation between diagnostic suites',
      'Clear report summary for family or physician follow-up',
    ],
    preparationNote: 'Our desk coordinates morning timings and advises on regular medication timing prior to your visit.',
    feeNote: 'Confirmed test details & current fee shared on enquiry',
  },
];

export interface DepartmentItem {
  id: string;
  name: string;
  focus: string;
  description: string;
  doctorInfo: string;
  availability: string;
  image: string;
  relatedServiceRoute: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'internal-medicine',
    name: 'Internal Medicine & General Consultation',
    focus: 'Preventive Care · Report Review · Primary Evaluation',
    description:
      'Consult experienced physicians to evaluate everyday health concerns, plan appropriate diagnostic investigations, and review completed lab or imaging reports.',
    doctorInfo: 'General & Internal Medicine Physicians',
    availability: 'Scheduled consultation slots — confirmed upon enquiry',
    image: IMAGES.doctorConsultation,
    relatedServiceRoute: '/doctor-consultation',
  },
  {
    id: 'cardiac-diagnostics',
    name: 'Non-Invasive Cardiac Diagnostics',
    focus: 'ECG · Treadmill Testing (TMT) · Heart Rhythm Support',
    description:
      'Dedicated cardiac testing department coordinating resting 12-lead ECGs and supervised treadmill exercise assessments with calm patient preparation.',
    doctorInfo: 'Cardiac Diagnostics Clinical Supervision Team',
    availability: 'Monday – Saturday (TMT by scheduled appointment)',
    image: IMAGES.tmt,
    relatedServiceRoute: '/services/tmt',
  },
  {
    id: 'radiology-imaging',
    name: 'Radiology & Ultrasound Imaging',
    focus: 'Ultrasound Sonography · Diagnostic X-Ray',
    description:
      'Structured imaging department delivering diagnostic ultrasound and radiographic studies with clear preparation support and attentive patient positioning.',
    doctorInfo: 'Diagnostic Radiologists & Imaging Technologists',
    availability: 'Monday – Saturday · Limited Sunday morning slots',
    image: IMAGES.ultrasound,
    relatedServiceRoute: '/services/ultrasound',
  },
  {
    id: 'pathology-lab',
    name: 'Pathology & Clinical Laboratory',
    focus: 'Routine Blood Work · Preventive Panels · Follow-Up Assays',
    description:
      'Organised clinical laboratory supporting routine blood investigations, preventive check-up panels, and physician-requested pathology tests.',
    doctorInfo: 'Pathology & Clinical Laboratory Specialists',
    availability: 'Daily morning sample collection from 07:00 AM',
    image: IMAGES.bloodLab,
    relatedServiceRoute: '/services/blood-labs',
  },
  {
    id: 'preventive-health',
    name: 'Preventive Health Check-Up Coordination',
    focus: 'Annual Screenings · Multi-Test Scheduling · Report Walkthroughs',
    description:
      'A dedicated coordination team helping individuals and families choose verified health check-up packages and complete tests comfortably in one visit.',
    doctorInfo: 'Preventive Care Coordinators & Reviewing Physicians',
    availability: 'Monday – Saturday morning check-up sessions',
    image: IMAGES.healthPackages,
    relatedServiceRoute: '/health-packages',
  },
];

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Integrated Range of Diagnostic Services',
    description:
      'Blood Labs, Ultrasound, X-Ray, ECG, TMT, Preventive Packages, and Doctor Consultations coordinated under one calm roof.',
  },
  {
    number: '02',
    title: 'Clear, Honest Testing Guidance',
    description:
      'We share test-specific preparation instructions when confirming your visit—so you know exactly what to expect before arriving.',
  },
  {
    number: '03',
    title: 'Convenient Appointment Enquiries',
    description:
      'Reach our desk online, by phone, or via WhatsApp for prompt scheduling assistance and confirmed slot timings.',
  },
  {
    number: '04',
    title: 'Patient-Focused Assistance Throughout',
    description:
      'From check-in and comfortable waiting areas to assisted transitions between suites, every step is paced around patient dignity.',
  },
  {
    number: '05',
    title: 'Accessible Service & Report Information',
    description:
      'Transparent communication around report turnaround times, collection procedures, and optional physician consultation follow-ups.',
  },
  {
    number: '06',
    title: 'Calm, Unhurried Clinical Spaces',
    description:
      'Purpose-designed examination suites with natural light, privacy, and attentive clinicians rather than crowded hospital corridors.',
  },
];

export const HOME_FAQS = [
  {
    question: 'How can I book a diagnostic test?',
    answer:
      'You can submit an appointment enquiry directly through our website form, call our patient desk, or send a WhatsApp enquiry. Our coordination team will contact you to confirm slot availability, fees, and any test preparation.',
  },
  {
    question: 'Do I need an appointment for blood testing?',
    answer:
      'While routine blood sample collection is available during morning and daytime hours, submitting an appointment request ahead of time allows us to confirm specific test availability, advise on fasting requirements, and minimise wait time.',
  },
  {
    question: 'How should I prepare for an ultrasound?',
    answer:
      'Ultrasound preparation depends on the exact scan requested by your doctor—some abdominal scans require fasting, whereas pelvic or urinary scans may require a comfortably full bladder. Our team confirms the exact preparation when scheduling your appointment.',
  },
  {
    question: 'Is fasting required before a blood test?',
    answer:
      'Not all blood tests require fasting. Certain metabolic, blood sugar, and lipid investigations require fasting for a specific number of hours, while many other tests do not. Please confirm with your physician or our desk before your visit.',
  },
  {
    question: 'How can I enquire about X-ray services?',
    answer:
      'Select X-Ray in our appointment enquiry form or call our reception desk with your doctor’s requisition details. We will confirm available imaging timings and share simple clothing or safety reminders.',
  },
  {
    question: 'What is an ECG test?',
    answer:
      'An electrocardiogram (ECG) is a brief, painless, non-invasive test that records the natural electrical activity of your heart using surface sensors placed on the skin. It supports physicians in evaluating heart rhythm.',
  },
  {
    question: 'What should I know before a TMT?',
    answer:
      'A Treadmill Test (TMT) records heart activity during supervised walking exercise. Wear comfortable walking shoes and loose two-piece attire, and ask your referring doctor regarding meal timing or regular medications before your appointment.',
  },
  {
    question: 'How can I view available health packages?',
    answer:
      'Visit our Health Packages section to explore our preventive screening pathways and submit an enquiry. Our team will share verified test inclusions, preparation steps, and current package fees.',
  },
  {
    question: 'How can I book a doctor consultation?',
    answer:
      'Choose Departments & Doctor Consultation from the navigation or enquiry form and let us know which department or report review you need. Our desk will confirm upcoming available consultation timings.',
  },
  {
    question: 'How do I collect my diagnostic report?',
    answer:
      'At the time of your visit, our team informs you of the expected turnaround window and available collection options—including in-centre printed report pickup and authorised digital delivery where applicable.',
  },
];

export interface HealthArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
}

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    slug: 'preparing-for-morning-diagnostic-visit',
    category: 'Patient Guidance',
    readTime: '4 min read',
    date: 'November 2026',
    title: 'How to Prepare Calmly for a Morning Diagnostic Appointment',
    excerpt:
      'A practical checklist covering requisition slips, fasting confirmation, hydration, and prior reports so your visit runs smoothly from check-in to finish.',
    image: IMAGES.bloodLab,
    sections: [
      {
        heading: 'Confirm Test-Specific Instructions Early',
        body: 'Because diagnostic preparation varies widely between blood panels, ultrasound examinations, and cardiac tests, always verify instructions with your referring physician or our patient desk a day before your visit rather than relying on general rules.',
      },
      {
        heading: 'Keep Your Documents Together',
        body: 'Bringing your physician’s prescription, a current list of medications, valid identification, and any earlier diagnostic reports helps both technologists and reviewing doctors maintain clear clinical continuity.',
      },
      {
        heading: 'Dress for Comfort and Ease',
        body: 'Two-piece, loose-fitting attire without dense metallic fasteners makes blood draws, ECG sensor placement, X-rays, and ultrasound examinations significantly more comfortable.',
      },
    ],
  },
  {
    slug: 'understanding-resting-ecg-vs-tmt',
    category: 'Cardiac Diagnostics',
    readTime: '5 min read',
    date: 'October 2026',
    title: 'ECG vs. Treadmill Test (TMT): Understanding What Each Test Observes',
    excerpt:
      'Why doctors sometimes recommend a resting electrocardiogram and other times advise a supervised exercise treadmill test for broader cardiac evaluation.',
    image: IMAGES.tmt,
    sections: [
      {
        heading: 'What a Resting ECG Captures',
        body: 'A resting 12-lead ECG records the heart’s electrical rhythm while you lie calmly on an examination bed. It takes only a few minutes and provides a clear snapshot of baseline rhythm and electrical conduction.',
      },
      {
        heading: 'How a Treadmill Test Adds Exercise Context',
        body: 'Some cardiac changes appear primarily when the heart works harder during physical exertion. During a supervised TMT, ECG tracings and blood pressure are monitored continuously while walking speed and gentle incline increase step by step.',
      },
      {
        heading: 'Follow Clinical Recommendations',
        body: 'Only a qualified physician can determine whether a resting ECG, a TMT, or another investigation is appropriate for your symptoms or preventive check-up.',
      },
    ],
  },
  {
    slug: 'why-preventive-health-checks-matter',
    category: 'Preventive Care',
    readTime: '4 min read',
    date: 'October 2026',
    title: 'Building a Consistent Routine Around Preventive Health Checks',
    excerpt:
      'How periodic diagnostic baselines help you and your physician observe subtle trends over time instead of waiting for urgent symptoms.',
    image: IMAGES.healthPackages,
    sections: [
      {
        heading: 'Value of Longitudinal Comparisons',
        body: 'Single laboratory numbers tell part of the story, while comparing results year over year alongside clinical history helps physicians recognize gradual shifts early.',
      },
      {
        heading: 'Tailoring Screenings to Your Stage of Life',
        body: 'Rather than selecting tests at random, speak with a doctor or enquire with our preventive coordination team to identify check-up pathways aligned with your age, lifestyle, and family history.',
      },
    ],
  },
];
