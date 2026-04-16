import { useState } from 'react';
import { BedDouble, User, CheckCircle2, XCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import usePatientStore from '../store/usePatientStore';
import useIPDStore from '../store/useIPDStore';
import { WARDS, PATIENT_STATUS } from '../utils/constants';
import { formatDateTime } from '../utils/helpers';
import Modal from '../components/ui/Modal';

export default function IPDWards() {
  const [selectedWard, setSelectedWard] = useState(WARDS[0].id);
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [selectedBed, setSelectedBed] = useState(null);

  const patients = usePatientStore((s) => s.patients);
  const dischargePatient = usePatientStore((s) => s.dischargePatient);
  const beds = useIPDStore((s) => s.beds);
  const admitPatient = useIPDStore((s) => s.admitPatient);
  const dischargeBed = useIPDStore((s) => s.dischargeBed);
  const getWardStats = useIPDStore((s) => s.getWardStats);

  const ipdPatients = patients.filter((p) => p.status === PATIENT_STATUS.IPD_ADMITTED);
  const wardBeds = beds[selectedWard] || [];

  const handleAdmit = (patientId) => {
    const patient = patients.find((p) => p.id === patientId);
    if (!patient || !selectedBed) return;
    admitPatient(selectedWard, selectedBed, patientId, patient.name);
    toast.success(`${patient.name} admitted to bed ${selectedBed}`, {
      style: { borderRadius: '12px', background: '#fff7ed', color: '#9a3412', border: '1px solid #fed7aa' },
    });
    setShowAdmitModal(false);
    setSelectedBed(null);
  };

  const handleDischarge = (wardId, bedNumber, patientId) => {
    dischargeBed(wardId, bedNumber);
    dischargePatient(patientId);
    toast.success('Patient discharged successfully', {
      style: { borderRadius: '12px', background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">IPD / Ward Management</h2>
        <p className="text-sm text-gray-500 mt-0.5">Manage bed assignments and patient admissions</p>
      </div>

      {/* Ward Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {WARDS.map((ward) => {
          const stats = getWardStats(ward.id);
          return (
            <button
              key={ward.id}
              onClick={() => setSelectedWard(ward.id)}
              className={`bg-white rounded-2xl border p-5 shadow-sm text-left transition-all cursor-pointer kpi-card-hover ${
                selectedWard === ward.id
                  ? 'border-primary-300 ring-2 ring-primary-100'
                  : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900">{ward.name}</h3>
                <BedDouble size={18} className="text-gray-400" />
              </div>
              <div className="flex gap-4">
                <div>
                  <p className="text-xl font-bold text-green-600">{stats.available}</p>
                  <p className="text-xs text-gray-400">Available</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-red-500">{stats.occupied}</p>
                  <p className="text-xs text-gray-400">Occupied</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                  <p className="text-xs text-gray-400">Total</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bed Grid */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-semibold text-gray-900">
            {WARDS.find((w) => w.id === selectedWard)?.name} — Bed Layout
          </h3>
          {ipdPatients.length > 0 && (
            <button
              onClick={() => setShowAdmitModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-xl transition-all cursor-pointer"
            >
              <User size={16} /> Admit Patient
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {wardBeds.map((bed) => (
            <div
              key={bed.number}
              className={`relative rounded-xl p-3 border-2 text-center transition-all ${
                bed.status === 'occupied'
                  ? 'bg-red-50 border-red-200 hover:border-red-300'
                  : 'bg-green-50 border-green-200 hover:border-green-300'
              }`}
            >
              <BedDouble
                size={22}
                className={`mx-auto mb-1 ${
                  bed.status === 'occupied' ? 'text-red-400' : 'text-green-400'
                }`}
              />
              <p className="text-xs font-bold text-gray-900">{bed.number}</p>
              {bed.status === 'occupied' && (
                <>
                  <p className="text-[10px] text-gray-500 truncate mt-1">{bed.patientName}</p>
                  <button
                    onClick={() => handleDischarge(selectedWard, bed.number, bed.patientId)}
                    className="mt-1.5 text-[10px] text-red-600 font-semibold hover:underline cursor-pointer"
                  >
                    Discharge
                  </button>
                </>
              )}
              <span
                className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ${
                  bed.status === 'occupied' ? 'bg-red-500' : 'bg-green-500'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-6 mt-5 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-3 h-3 rounded-full bg-green-500" /> Available
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-3 h-3 rounded-full bg-red-500" /> Occupied
          </div>
        </div>
      </div>

      {/* Admit Modal */}
      <Modal isOpen={showAdmitModal} onClose={() => setShowAdmitModal(false)} title="Admit Patient" size="md">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Patient</label>
            {ipdPatients.length === 0 ? (
              <p className="text-sm text-gray-400">No patients pending IPD admission</p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {ipdPatients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => {
                      const availableBed = wardBeds.find((b) => b.status === 'available');
                      if (availableBed) {
                        setSelectedBed(availableBed.number);
                        handleAdmit(patient.id);
                      } else {
                        toast.error('No available beds in this ward', { style: { borderRadius: '12px' } });
                      }
                    }}
                    className="w-full text-left px-4 py-3 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-all cursor-pointer flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center text-sm font-semibold text-orange-700">
                      {patient.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{patient.name}</p>
                      <p className="text-xs text-gray-400">{patient.id} • {patient.age}y</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
