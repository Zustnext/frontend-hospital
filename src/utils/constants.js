// Patient workflow statuses
export const PATIENT_STATUS = {
  REGISTERED: 'REGISTERED',
  WAITING_VITALS: 'WAITING_VITALS',
  VITALS_DONE: 'VITALS_DONE',
  CONSULTING: 'CONSULTING',
  LAB_PENDING: 'LAB_PENDING',
  PHARMACY_PENDING: 'PHARMACY_PENDING',
  IPD_ADMITTED: 'IPD_ADMITTED',
  DISCHARGED: 'DISCHARGED',
};

export const STATUS_LABELS = {
  [PATIENT_STATUS.REGISTERED]: 'Registered',
  [PATIENT_STATUS.WAITING_VITALS]: 'Waiting for Vitals',
  [PATIENT_STATUS.VITALS_DONE]: 'Vitals Recorded',
  [PATIENT_STATUS.CONSULTING]: 'In Consultation',
  [PATIENT_STATUS.LAB_PENDING]: 'Lab Pending',
  [PATIENT_STATUS.PHARMACY_PENDING]: 'Pharmacy Pending',
  [PATIENT_STATUS.IPD_ADMITTED]: 'IPD Admitted',
  [PATIENT_STATUS.DISCHARGED]: 'Discharged',
};

export const STATUS_COLORS = {
  [PATIENT_STATUS.REGISTERED]: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  [PATIENT_STATUS.WAITING_VITALS]: { bg: 'bg-yellow-50', text: 'text-yellow-700', dot: 'bg-yellow-500' },
  [PATIENT_STATUS.VITALS_DONE]: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  [PATIENT_STATUS.CONSULTING]: { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-500' },
  [PATIENT_STATUS.LAB_PENDING]: { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-500' },
  [PATIENT_STATUS.PHARMACY_PENDING]: { bg: 'bg-teal-50', text: 'text-teal-700', dot: 'bg-teal-500' },
  [PATIENT_STATUS.IPD_ADMITTED]: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  [PATIENT_STATUS.DISCHARGED]: { bg: 'bg-gray-50', text: 'text-gray-700', dot: 'bg-gray-500' },
};

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

export const VITAL_RANGES = {
  bloodPressureSystolic: { min: 90, max: 140, unit: 'mmHg', label: 'Systolic BP' },
  bloodPressureDiastolic: { min: 60, max: 90, unit: 'mmHg', label: 'Diastolic BP' },
  pulse: { min: 60, max: 100, unit: 'BPM', label: 'Pulse Rate' },
  temperature: { min: 97.0, max: 99.5, unit: '°F', label: 'Temperature' },
  weight: { min: 2, max: 300, unit: 'KG', label: 'Weight' },
  spo2: { min: 95, max: 100, unit: '%', label: 'SPO2' },
};

export const LAB_TESTS = [
  { id: 'cbc', name: 'Complete Blood Count (CBC)', cost: 350 },
  { id: 'blood_sugar', name: 'Blood Sugar (Fasting)', cost: 150 },
  { id: 'blood_sugar_pp', name: 'Blood Sugar (PP)', cost: 150 },
  { id: 'lipid_profile', name: 'Lipid Profile', cost: 800 },
  { id: 'liver_function', name: 'Liver Function Test (LFT)', cost: 900 },
  { id: 'kidney_function', name: 'Kidney Function Test (KFT)', cost: 800 },
  { id: 'thyroid', name: 'Thyroid Profile (T3, T4, TSH)', cost: 650 },
  { id: 'urine_routine', name: 'Urine Routine & Microscopy', cost: 200 },
  { id: 'hba1c', name: 'HbA1c', cost: 500 },
  { id: 'vitamin_d', name: 'Vitamin D', cost: 1200 },
  { id: 'vitamin_b12', name: 'Vitamin B12', cost: 900 },
  { id: 'xray_chest', name: 'X-Ray Chest', cost: 400 },
  { id: 'ecg', name: 'ECG', cost: 300 },
  { id: 'ultrasound', name: 'Ultrasound Abdomen', cost: 1500 },
];

export const COMMON_MEDICINES = [
  'Paracetamol 500mg',
  'Amoxicillin 500mg',
  'Azithromycin 500mg',
  'Cetirizine 10mg',
  'Omeprazole 20mg',
  'Pantoprazole 40mg',
  'Metformin 500mg',
  'Amlodipine 5mg',
  'Atorvastatin 10mg',
  'Ibuprofen 400mg',
  'Dolo 650mg',
  'Crocin Advance',
  'Montelukast 10mg',
  'Levocetrizine 5mg',
  'Vitamin D3 60000 IU',
  'Calcium + Vitamin D3',
  'Iron + Folic Acid',
  'B-Complex',
  'Ranitidine 150mg',
  'Domperidone 10mg',
];

export const FREQUENCY_OPTIONS = [
  'Once daily (OD)',
  'Twice daily (BD)',
  'Three times daily (TDS)',
  'Four times daily (QDS)',
  'Every 8 hours (Q8H)',
  'Every 6 hours (Q6H)',
  'Before meals',
  'After meals',
  'At bedtime (HS)',
  'As needed (SOS)',
];

export const DURATION_OPTIONS = [
  '3 days',
  '5 days',
  '7 days',
  '10 days',
  '14 days',
  '21 days',
  '1 month',
  '2 months',
  '3 months',
];

export const WARDS = [
  { id: 'general', name: 'General Ward', totalBeds: 20, prefix: 'GW' },
  { id: 'icu', name: 'ICU', totalBeds: 10, prefix: 'ICU' },
  { id: 'maternity', name: 'Maternity', totalBeds: 12, prefix: 'MAT' },
];

export const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { id: 'reception', label: 'Reception', path: '/reception', icon: 'UserPlus' },
  { id: 'nurse', label: 'Nurse Desk', path: '/nurse', icon: 'Heart' },
  { id: 'doctor', label: 'Doctor Desk', path: '/doctor', icon: 'Stethoscope' },
  { id: 'laboratory', label: 'Laboratory', path: '/laboratory', icon: 'FlaskConical' },
  { id: 'pharmacy', label: 'Pharmacy', path: '/pharmacy', icon: 'Pill' },
  { id: 'ipd', label: 'IPD / Wards', path: '/ipd', icon: 'BedDouble' },
];
