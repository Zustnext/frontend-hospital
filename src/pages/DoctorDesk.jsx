import { useState } from 'react';
import {
  Stethoscope,
  User,
  Heart,
  Thermometer,
  Activity,
  FlaskConical,
  Pill,
  BedDouble,
  Plus,
  Trash2,
  Send,
  FileText,
} from 'lucide-react';
import toast from 'react-hot-toast';
import usePatientStore from '../store/usePatientStore';
import { PATIENT_STATUS, VITAL_RANGES, LAB_TESTS, COMMON_MEDICINES, FREQUENCY_OPTIONS, DURATION_OPTIONS } from '../utils/constants';
import { filterBySearch, formatTime } from '../utils/helpers';
import SearchBar from '../components/ui/SearchBar';
import Badge from '../components/ui/Badge';

export default function DoctorDesk() {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [search, setSearch] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [prescriptions, setPrescriptions] = useState([]);
  const [selectedLabTests, setSelectedLabTests] = useState([]);
  const [medSearch, setMedSearch] = useState('');
  const [showMedDropdown, setShowMedDropdown] = useState(false);

  const patients = usePatientStore((s) => s.patients);
  const saveConsultation = usePatientStore((s) => s.saveConsultation);
  const addPrescriptions = usePatientStore((s) => s.addPrescriptions);
  const sendToLab = usePatientStore((s) => s.sendToLab);
  const sendToPharmacy = usePatientStore((s) => s.sendToPharmacy);
  const recommendIPD = usePatientStore((s) => s.recommendIPD);
  const startConsultation = usePatientStore((s) => s.startConsultation);

  const queue = patients.filter((p) => p.status === PATIENT_STATUS.VITALS_DONE || p.status === PATIENT_STATUS.CONSULTING);
  const filteredQueue = filterBySearch(queue, search, ['name', 'id']);

  const selectPatient = (patient) => {
    setSelectedPatient(patient);
    setSymptoms(patient.consultation?.symptoms || '');
    setDiagnosis(patient.consultation?.diagnosis || '');
    setPrescriptions(patient.prescriptions || []);
    setSelectedLabTests([]);
    if (patient.status === PATIENT_STATUS.VITALS_DONE) {
      startConsultation(patient.id);
    }
  };

  const addMedicine = (med) => {
    setPrescriptions([...prescriptions, { medicine: med, dosage: '', frequency: '', duration: '' }]);
    setMedSearch('');
    setShowMedDropdown(false);
  };

  const updatePrescription = (index, field, value) => {
    const updated = [...prescriptions];
    updated[index] = { ...updated[index], [field]: value };
    setPrescriptions(updated);
  };

  const removePrescription = (index) => {
    setPrescriptions(prescriptions.filter((_, i) => i !== index));
  };

  const toggleLabTest = (test) => {
    setSelectedLabTests((prev) =>
      prev.find((t) => t.id === test.id)
        ? prev.filter((t) => t.id !== test.id)
        : [...prev, test]
    );
  };

  const handleSave = () => {
    if (!selectedPatient) return;
    saveConsultation(selectedPatient.id, { symptoms, diagnosis });
    if (prescriptions.length > 0) {
      addPrescriptions(selectedPatient.id, prescriptions);
    }
    toast.success('Consultation saved!', { style: { borderRadius: '12px' } });
  };

  const handleSendToLab = () => {
    if (selectedLabTests.length === 0) {
      toast.error('Select at least one lab test', { style: { borderRadius: '12px' } });
      return;
    }
    handleSave();
    sendToLab(selectedPatient.id, selectedLabTests);
    toast.success(`${selectedLabTests.length} lab test(s) ordered`, {
      style: { borderRadius: '12px', background: '#faf5ff', color: '#6b21a8', border: '1px solid #e9d5ff' },
    });
    setSelectedPatient(null);
  };

  const handleSendToPharmacy = () => {
    if (prescriptions.length === 0) {
      toast.error('Add at least one prescription', { style: { borderRadius: '12px' } });
      return;
    }
    handleSave();
    sendToPharmacy(selectedPatient.id);
    toast.success('Patient sent to Pharmacy', {
      style: { borderRadius: '12px', background: '#f0fdfa', color: '#134e4a', border: '1px solid #99f6e4' },
    });
    setSelectedPatient(null);
  };

  const handleRecommendIPD = () => {
    handleSave();
    recommendIPD(selectedPatient.id);
    toast.success('Patient recommended for IPD admission', {
      style: { borderRadius: '12px', background: '#fff7ed', color: '#9a3412', border: '1px solid #fed7aa' },
    });
    setSelectedPatient(null);
  };

  const filteredMeds = COMMON_MEDICINES.filter((m) =>
    m.toLowerCase().includes(medSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Doctor's Workstation</h2>
        <p className="text-sm text-gray-500 mt-0.5">Clinical assessment, prescriptions, and patient routing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Queue */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Stethoscope size={16} className="text-purple-500" />
                Patient Queue
              </h3>
              <span className="bg-purple-50 text-purple-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                {queue.length}
              </span>
            </div>
            <SearchBar value={search} onChange={setSearch} placeholder="Search queue..." />
          </div>
          <div className="divide-y divide-gray-50 max-h-[calc(100vh-320px)] overflow-y-auto">
            {filteredQueue.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Stethoscope size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No patients in queue</p>
              </div>
            ) : (
              filteredQueue.map((patient) => (
                <button
                  key={patient.id}
                  onClick={() => selectPatient(patient)}
                  className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors cursor-pointer ${
                    selectedPatient?.id === patient.id
                      ? 'bg-purple-50 border-l-3 border-purple-500'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center text-sm font-semibold text-green-700 flex-shrink-0">
                    {patient.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{patient.name}</p>
                    <p className="text-xs text-gray-400">{patient.id} • {patient.age}y</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Main Work Area */}
        <div className="lg:col-span-3 space-y-5">
          {!selectedPatient ? (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center py-20 text-gray-400">
              <User size={48} className="mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">Select a patient from the queue</p>
            </div>
          ) : (
            <>
              {/* Patient Vitals Profile */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-lg font-bold text-primary-700">
                    {selectedPatient.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{selectedPatient.name}</h3>
                    <p className="text-sm text-gray-500">{selectedPatient.id} • {selectedPatient.age}y • {selectedPatient.gender}</p>
                  </div>
                  <Badge status={selectedPatient.status} size="md" />
                </div>

                {selectedPatient.vitals && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
                    {[
                      { label: 'BP', value: `${selectedPatient.vitals.bloodPressureSystolic}/${selectedPatient.vitals.bloodPressureDiastolic}`, unit: 'mmHg', icon: Activity, color: 'text-red-500' },
                      { label: 'Pulse', value: selectedPatient.vitals.pulse, unit: 'BPM', icon: Heart, color: 'text-pink-500' },
                      { label: 'Temp', value: selectedPatient.vitals.temperature, unit: '°F', icon: Thermometer, color: 'text-orange-500' },
                      { label: 'Weight', value: selectedPatient.vitals.weight, unit: 'KG', icon: User, color: 'text-blue-500' },
                      { label: 'SPO2', value: selectedPatient.vitals.spo2, unit: '%', icon: Activity, color: 'text-green-500' },
                    ].map((vital) => (
                      <div key={vital.label} className="bg-gray-50 rounded-xl p-3 text-center">
                        <vital.icon size={16} className={`mx-auto mb-1 ${vital.color}`} />
                        <p className="text-lg font-bold text-gray-900">{vital.value}</p>
                        <p className="text-xs text-gray-400">{vital.label} ({vital.unit})</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Clinical Assessment */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-4">
                  <FileText size={16} className="text-primary-500" /> Clinical Assessment
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Symptoms & History</label>
                    <textarea
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none"
                      placeholder="Describe symptoms, history..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Clinical Diagnosis</label>
                    <textarea
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none"
                      placeholder="Diagnosis..."
                    />
                  </div>
                </div>
              </div>

              {/* Prescription System */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-4">
                  <Pill size={16} className="text-teal-500" /> Prescriptions
                </h4>

                {/* Medicine Search */}
                <div className="relative mb-4 max-w-sm">
                  <input
                    type="text"
                    value={medSearch}
                    onChange={(e) => {
                      setMedSearch(e.target.value);
                      setShowMedDropdown(true);
                    }}
                    onFocus={() => setShowMedDropdown(true)}
                    placeholder="Search & add medicine..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  />
                  {showMedDropdown && medSearch && (
                    <div className="absolute top-full mt-1 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg max-h-48 overflow-y-auto z-20">
                      {filteredMeds.map((med) => (
                        <button
                          key={med}
                          onClick={() => addMedicine(med)}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-primary-50 transition-colors cursor-pointer flex items-center gap-2"
                        >
                          <Plus size={14} className="text-primary-500" />
                          {med}
                        </button>
                      ))}
                      {filteredMeds.length === 0 && (
                        <div className="px-4 py-3 text-sm text-gray-400">No medicines found</div>
                      )}
                    </div>
                  )}
                </div>

                {/* Prescription Table */}
                {prescriptions.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 rounded-t-xl">
                          <th className="text-left py-2.5 px-3 text-xs font-semibold text-gray-500">Medicine</th>
                          <th className="text-left py-2.5 px-3 text-xs font-semibold text-gray-500">Dosage</th>
                          <th className="text-left py-2.5 px-3 text-xs font-semibold text-gray-500">Frequency</th>
                          <th className="text-left py-2.5 px-3 text-xs font-semibold text-gray-500">Duration</th>
                          <th className="py-2.5 px-3"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {prescriptions.map((rx, idx) => (
                          <tr key={idx}>
                            <td className="py-2.5 px-3 font-medium text-gray-900">{rx.medicine}</td>
                            <td className="py-2.5 px-3">
                              <input
                                type="text"
                                value={rx.dosage}
                                onChange={(e) => updatePrescription(idx, 'dosage', e.target.value)}
                                placeholder="e.g. 1 tablet"
                                className="px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs w-28 focus:outline-none focus:ring-1 focus:ring-primary-500"
                              />
                            </td>
                            <td className="py-2.5 px-3">
                              <select
                                value={rx.frequency}
                                onChange={(e) => updatePrescription(idx, 'frequency', e.target.value)}
                                className="px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                              >
                                <option value="">Select</option>
                                {FREQUENCY_OPTIONS.map((f) => (
                                  <option key={f} value={f}>{f}</option>
                                ))}
                              </select>
                            </td>
                            <td className="py-2.5 px-3">
                              <select
                                value={rx.duration}
                                onChange={(e) => updatePrescription(idx, 'duration', e.target.value)}
                                className="px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                              >
                                <option value="">Select</option>
                                {DURATION_OPTIONS.map((d) => (
                                  <option key={d} value={d}>{d}</option>
                                ))}
                              </select>
                            </td>
                            <td className="py-2.5 px-3">
                              <button onClick={() => removePrescription(idx)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Lab Orders */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-4">
                  <FlaskConical size={16} className="text-purple-500" /> Lab Orders
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {LAB_TESTS.map((test) => {
                    const isSelected = selectedLabTests.find((t) => t.id === test.id);
                    return (
                      <label
                        key={test.id}
                        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-purple-50 border border-purple-200'
                            : 'bg-gray-50 border border-transparent hover:bg-gray-100'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={!!isSelected}
                          onChange={() => toggleLabTest(test)}
                          className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{test.name}</p>
                          <p className="text-xs text-gray-400">₹{test.cost}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleSendToLab}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  <FlaskConical size={18} /> Send to Lab
                </button>
                <button
                  onClick={handleSendToPharmacy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  <Pill size={18} /> Send to Pharmacy
                </button>
                <button
                  onClick={handleRecommendIPD}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  <BedDouble size={18} /> Recommend IPD
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
