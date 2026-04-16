import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WARDS } from '../utils/constants';

const initializeBeds = () => {
  const beds = {};
  WARDS.forEach((ward) => {
    beds[ward.id] = [];
    for (let i = 1; i <= ward.totalBeds; i++) {
      beds[ward.id].push({
        number: `${ward.prefix}-${String(i).padStart(3, '0')}`,
        wardId: ward.id,
        status: 'available', // available | occupied | reserved
        patientId: null,
        patientName: null,
        admittedAt: null,
      });
    }
  });
  return beds;
};

const useIPDStore = create(
  persist(
    (set, get) => ({
      beds: initializeBeds(),

      // Admit patient to a bed
      admitPatient: (wardId, bedNumber, patientId, patientName) => {
        set((state) => ({
          beds: {
            ...state.beds,
            [wardId]: state.beds[wardId].map((bed) =>
              bed.number === bedNumber
                ? {
                    ...bed,
                    status: 'occupied',
                    patientId,
                    patientName,
                    admittedAt: new Date().toISOString(),
                  }
                : bed
            ),
          },
        }));
      },

      // Discharge from bed
      dischargeBed: (wardId, bedNumber) => {
        set((state) => ({
          beds: {
            ...state.beds,
            [wardId]: state.beds[wardId].map((bed) =>
              bed.number === bedNumber
                ? {
                    ...bed,
                    status: 'available',
                    patientId: null,
                    patientName: null,
                    admittedAt: null,
                  }
                : bed
            ),
          },
        }));
      },

      // Get ward stats
      getWardStats: (wardId) => {
        const beds = get().beds[wardId] || [];
        return {
          total: beds.length,
          occupied: beds.filter((b) => b.status === 'occupied').length,
          available: beds.filter((b) => b.status === 'available').length,
        };
      },

      // Get all occupied beds
      getOccupiedBeds: () => {
        const allBeds = [];
        Object.values(get().beds).forEach((wardBeds) => {
          wardBeds.forEach((bed) => {
            if (bed.status === 'occupied') allBeds.push(bed);
          });
        });
        return allBeds;
      },
    }),
    {
      name: 'hms-ipd-store',
    }
  )
);

export default useIPDStore;
