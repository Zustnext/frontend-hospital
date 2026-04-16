// Generate unique patient ID
let patientCounter = 1000;
export const generatePatientId = () => {
  patientCounter += 1;
  return `PT-${String(patientCounter).padStart(5, '0')}`;
};

// Generate unique order ID
let orderCounter = 0;
export const generateOrderId = (prefix = 'ORD') => {
  orderCounter += 1;
  return `${prefix}-${Date.now()}-${String(orderCounter).padStart(3, '0')}`;
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

// Format time
export const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

// Format date and time
export const formatDateTime = (dateString) => {
  return `${formatDate(dateString)} ${formatTime(dateString)}`;
};

// Check if vital is in normal range
export const isVitalNormal = (vitalKey, value) => {
  const { VITAL_RANGES } = require('./constants');
  const range = VITAL_RANGES[vitalKey];
  if (!range) return true;
  const numVal = parseFloat(value);
  if (isNaN(numVal)) return true;
  return numVal >= range.min && numVal <= range.max;
};

// Get vital status class
export const getVitalStatusClass = (vitalKey, value) => {
  const { VITAL_RANGES } = require('./constants');
  const range = VITAL_RANGES[vitalKey];
  if (!range) return '';
  const numVal = parseFloat(value);
  if (isNaN(numVal)) return '';
  if (numVal < range.min || numVal > range.max) {
    return 'text-red-600 font-semibold';
  }
  return 'text-green-600';
};

// Search filter helper
export const filterBySearch = (items, searchTerm, fields = ['name', 'patientId']) => {
  if (!searchTerm.trim()) return items;
  const lower = searchTerm.toLowerCase();
  return items.filter((item) =>
    fields.some((field) => {
      const value = item[field];
      return value && String(value).toLowerCase().includes(lower);
    })
  );
};

// Get today's date string
export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

// Calculate age from date of birth (not used currently, but useful)
export const calculateAge = (dob) => {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};
