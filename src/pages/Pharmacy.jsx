import { useState } from 'react';
import { Pill, CheckCircle2, Package, DollarSign, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import usePatientStore from '../store/usePatientStore';
import { PATIENT_STATUS } from '../utils/constants';
import { filterBySearch, formatDateTime } from '../utils/helpers';
import SearchBar from '../components/ui/SearchBar';

export default function Pharmacy() {
  const [search, setSearch] = useState('');
  const patients = usePatientStore((s) => s.patients);
  const completePharmacyOrder = usePatientStore((s) => s.completePharmacyOrder);

  const pharmacyPatients = patients.filter(
    (p) => p.status === PATIENT_STATUS.PHARMACY_PENDING
  );
  const completedPatients = patients.filter(
    (p) => p.pharmacyCompletedAt
  );
  const filteredPatients = filterBySearch(pharmacyPatients, search, ['name', 'id']);

  const handleDispense = (patientId, patientName) => {
    completePharmacyOrder(patientId);
    toast.success(`Medicines dispensed for ${patientName}`, {
      style: { borderRadius: '12px', background: '#f0fdfa', color: '#134e4a', border: '1px solid #99f6e4' },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Pharmacy</h2>
        <p className="text-sm text-gray-500 mt-0.5">Dispense prescribed medicines and finalize billing</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm kpi-card-hover">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
              <ShoppingCart size={20} className="text-teal-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{pharmacyPatients.length}</p>
              <p className="text-xs text-gray-500">Pending Dispensing</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm kpi-card-hover">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
              <CheckCircle2 size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{completedPatients.length}</p>
              <p className="text-xs text-gray-500">Dispensed Today</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm kpi-card-hover">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
              <Package size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {pharmacyPatients.reduce((sum, p) => sum + (p.prescriptions?.length || 0), 0)}
              </p>
              <p className="text-xs text-gray-500">Total Medicines</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md">
        <SearchBar value={search} onChange={setSearch} placeholder="Search pharmacy queue..." />
      </div>

      {/* Dispensing Queue */}
      {filteredPatients.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center py-16 text-gray-400">
          <Pill size={40} className="mx-auto mb-3 opacity-50" />
          <p className="text-sm font-medium">No pending prescriptions</p>
          <p className="text-xs mt-1">Prescriptions from Doctor's desk will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPatients.map((patient) => (
            <div key={patient.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Patient Header */}
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-sm font-semibold text-teal-700">
                    {patient.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{patient.name}</p>
                    <p className="text-xs text-gray-400">{patient.id} • {patient.age}y • {patient.gender}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDispense(patient.id, patient.name)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-xl transition-all cursor-pointer"
                >
                  <CheckCircle2 size={16} />
                  Dispense & Bill
                </button>
              </div>

              {/* Prescriptions */}
              {patient.prescriptions && patient.prescriptions.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50/80">
                        <th className="text-left py-3 px-5 text-xs font-semibold text-gray-500">Medicine</th>
                        <th className="text-left py-3 px-5 text-xs font-semibold text-gray-500">Dosage</th>
                        <th className="text-left py-3 px-5 text-xs font-semibold text-gray-500">Frequency</th>
                        <th className="text-left py-3 px-5 text-xs font-semibold text-gray-500">Duration</th>
                        <th className="text-left py-3 px-5 text-xs font-semibold text-gray-500">Stock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {patient.prescriptions.map((rx, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50">
                          <td className="py-3 px-5 font-medium text-gray-900 flex items-center gap-2">
                            <Pill size={14} className="text-teal-400" />
                            {rx.medicine}
                          </td>
                          <td className="py-3 px-5 text-gray-600">{rx.dosage || '—'}</td>
                          <td className="py-3 px-5 text-gray-600">{rx.frequency || '—'}</td>
                          <td className="py-3 px-5 text-gray-600">{rx.duration || '—'}</td>
                          <td className="py-3 px-5">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                              In Stock
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-5 text-center text-gray-400 text-sm">No prescriptions available</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
