import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PATIENT_STATUS } from '../utils/constants';

let idCounter = Date.now();
const genId = () => `PT-${String(++idCounter).slice(-5)}`;

const usePatientStore = create(
  persist(
    (set, get) => ({
      patients: [],
      visits: [],

      // Register a new patient
      registerPatient: (data) => {
        const patientId = genId();
        const now = new Date().toISOString();
        const patient = {
          id: patientId,
          ...data,
          age: Number(data.age),
          status: PATIENT_STATUS.WAITING_VITALS,
          registeredAt: now,
          vitals: null,
          consultation: null,
          prescriptions: [],
          labOrders: [],
        };
        const visit = {
          id: `V-${Date.now()}`,
          patientId,
          date: now,
          type: 'OPD',
          status: PATIENT_STATUS.WAITING_VITALS,
        };
        set((state) => ({
          patients: [patient, ...state.patients],
          visits: [visit, ...state.visits],
        }));
        return patientId;
      },

      // Record vitals for a patient
      recordVitals: (patientId, vitals) => {
        const now = new Date().toISOString();
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? {
                  ...p,
                  status: PATIENT_STATUS.VITALS_DONE,
                  vitals: {
                    ...vitals,
                    recordedAt: now,
                    bloodPressureSystolic: Number(vitals.bloodPressureSystolic),
                    bloodPressureDiastolic: Number(vitals.bloodPressureDiastolic),
                    pulse: Number(vitals.pulse),
                    temperature: Number(vitals.temperature),
                    weight: Number(vitals.weight),
                    spo2: Number(vitals.spo2),
                  },
                }
              : p
          ),
        }));
      },

      // Start consultation
      startConsultation: (patientId) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? { ...p, status: PATIENT_STATUS.CONSULTING }
              : p
          ),
        }));
      },

      // Save clinical assessment
      saveConsultation: (patientId, consultation) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? {
                  ...p,
                  consultation: {
                    ...consultation,
                    date: new Date().toISOString(),
                  },
                }
              : p
          ),
        }));
      },

      // Add prescriptions
      addPrescriptions: (patientId, prescriptions) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? { ...p, prescriptions: [...p.prescriptions, ...prescriptions] }
              : p
          ),
        }));
      },

      // Send to lab
      sendToLab: (patientId, labTests) => {
        const orders = labTests.map((test) => ({
          id: `LAB-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          patientId,
          testId: test.id,
          testName: test.name,
          cost: test.cost,
          status: 'pending',
          orderedAt: new Date().toISOString(),
          findings: '',
        }));
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? {
                  ...p,
                  status: PATIENT_STATUS.LAB_PENDING,
                  labOrders: [...p.labOrders, ...orders],
                }
              : p
          ),
        }));
      },

      // Send to pharmacy
      sendToPharmacy: (patientId) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? { ...p, status: PATIENT_STATUS.PHARMACY_PENDING }
              : p
          ),
        }));
      },

      // Recommend for IPD
      recommendIPD: (patientId) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? { ...p, status: PATIENT_STATUS.IPD_ADMITTED }
              : p
          ),
        }));
      },

      // Update lab result
      updateLabResult: (patientId, orderId, findings, cost) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? {
                  ...p,
                  labOrders: p.labOrders.map((o) =>
                    o.id === orderId
                      ? { ...o, findings, cost: Number(cost), status: 'completed', completedAt: new Date().toISOString() }
                      : o
                  ),
                }
              : p
          ),
        }));
      },

      // Complete pharmacy order
      completePharmacyOrder: (patientId) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId
              ? { ...p, status: PATIENT_STATUS.DISCHARGED, pharmacyCompletedAt: new Date().toISOString() }
              : p
          ),
        }));
      },

      // Discharge patient
      dischargePatient: (patientId) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patientId ? { ...p, status: PATIENT_STATUS.DISCHARGED } : p
          ),
        }));
      },

      // Get patients by status
      getPatientsByStatus: (status) => {
        return get().patients.filter((p) => p.status === status);
      },

      // Get patient by ID
      getPatientById: (id) => {
        return get().patients.find((p) => p.id === id);
      },

      // Get today's patients
      getTodaysPatients: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().patients.filter(
          (p) => p.registeredAt && p.registeredAt.startsWith(today)
        );
      },
    }),
    {
      name: 'hms-patient-store',
    }
  )
);

export default usePatientStore;
