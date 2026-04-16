import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Heart, Clock, User, AlertTriangle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import usePatientStore from '../store/usePatientStore';
import { vitalsSchema } from '../utils/validation';
import { PATIENT_STATUS, VITAL_RANGES } from '../utils/constants';
import { filterBySearch, formatTime } from '../utils/helpers';
import SearchBar from '../components/ui/SearchBar';
import Badge from '../components/ui/Badge';

function VitalInput({ label, unit, range, register, name, error, value }) {
  const numVal = parseFloat(value);
  const isAbnormal = !isNaN(numVal) && (numVal < range.min || numVal > range.max);
  const isNormal = !isNaN(numVal) && numVal >= range.min && numVal <= range.max;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label} *</label>
      <div className="relative">
        <input
          {...register(name)}
          className={`w-full px-4 py-2.5 pr-16 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
            isAbnormal
              ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/50'
              : isNormal
              ? 'border-green-300 focus:ring-green-500/20 focus:border-green-500'
              : 'border-gray-200 focus:ring-primary-500/20 focus:border-primary-500'
          }`}
          placeholder={`${range.min}–${range.max}`}
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
          {unit}
        </span>
      </div>
      <div className="flex items-center justify-between mt-1">
        {error ? (
          <p className="text-xs text-red-500">{error.message}</p>
        ) : (
          <p className="text-xs text-gray-400">
            Normal: {range.min}–{range.max} {unit}
          </p>
        )}
        {isAbnormal && (
          <span className="text-xs text-red-500 flex items-center gap-1">
            <AlertTriangle size={12} /> Abnormal
          </span>
        )}
        {isNormal && (
          <span className="text-xs text-green-500 flex items-center gap-1">
            <CheckCircle2 size={12} /> Normal
          </span>
        )}
      </div>
    </div>
  );
}

export default function NurseDesk() {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [search, setSearch] = useState('');
  const patients = usePatientStore((s) => s.patients);
  const recordVitals = usePatientStore((s) => s.recordVitals);

  const waitingPatients = patients.filter(
    (p) => p.status === PATIENT_STATUS.WAITING_VITALS
  );

  const filteredWaiting = filterBySearch(waitingPatients, search, ['name', 'id']);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vitalsSchema),
    defaultValues: {
      bloodPressureSystolic: '',
      bloodPressureDiastolic: '',
      pulse: '',
      temperature: '',
      weight: '',
      spo2: '',
    },
  });

  const watchedValues = watch();

  const onSubmit = (data) => {
    if (!selectedPatient) return;
    recordVitals(selectedPatient.id, data);
    toast.success(`Vitals recorded for ${selectedPatient.name}. Moved to Doctor's Queue.`, {
      duration: 4000,
      style: {
        borderRadius: '12px',
        background: '#f0fdf4',
        color: '#166534',
        border: '1px solid #bbf7d0',
      },
    });
    setSelectedPatient(null);
    reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Nurse Desk — Triage</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Record patient vitals and forward to Doctor's queue
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Waiting List */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Clock size={16} className="text-yellow-500" />
                Waiting List
              </h3>
              <span className="bg-yellow-50 text-yellow-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                {waitingPatients.length}
              </span>
            </div>
            <SearchBar value={search} onChange={setSearch} placeholder="Search waiting list..." />
          </div>
          <div className="divide-y divide-gray-50 max-h-[calc(100vh-320px)] overflow-y-auto">
            {filteredWaiting.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Heart size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No patients waiting</p>
              </div>
            ) : (
              filteredWaiting.map((patient) => (
                <button
                  key={patient.id}
                  onClick={() => {
                    setSelectedPatient(patient);
                    reset();
                  }}
                  className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors cursor-pointer ${
                    selectedPatient?.id === patient.id
                      ? 'bg-primary-50 border-l-3 border-primary-500'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-yellow-50 flex items-center justify-center text-sm font-semibold text-yellow-700 flex-shrink-0">
                    {patient.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{patient.name}</p>
                    <p className="text-xs text-gray-400">
                      {patient.id} • {patient.age}y • {formatTime(patient.registeredAt)}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right — Vitals Entry */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          {!selectedPatient ? (
            <div className="text-center py-20 text-gray-400">
              <User size={48} className="mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">Select a patient from the waiting list</p>
              <p className="text-xs mt-1">Click on a patient to record their vitals</p>
            </div>
          ) : (
            <>
              {/* Patient Info Header */}
              <div className="flex items-center gap-4 pb-4 mb-6 border-b border-gray-100">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-lg font-bold text-primary-700">
                  {selectedPatient.name?.charAt(0)?.toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedPatient.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {selectedPatient.id} • {selectedPatient.age} years •{' '}
                    {selectedPatient.gender?.charAt(0)?.toUpperCase() + selectedPatient.gender?.slice(1)}
                  </p>
                </div>
                <Badge status={selectedPatient.status} size="md" />
              </div>

              {/* Vitals Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <Heart size={16} className="text-red-500" />
                  Record Vitals
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <VitalInput
                    label="Systolic BP"
                    unit="mmHg"
                    range={VITAL_RANGES.bloodPressureSystolic}
                    register={register}
                    name="bloodPressureSystolic"
                    error={errors.bloodPressureSystolic}
                    value={watchedValues.bloodPressureSystolic}
                  />
                  <VitalInput
                    label="Diastolic BP"
                    unit="mmHg"
                    range={VITAL_RANGES.bloodPressureDiastolic}
                    register={register}
                    name="bloodPressureDiastolic"
                    error={errors.bloodPressureDiastolic}
                    value={watchedValues.bloodPressureDiastolic}
                  />
                  <VitalInput
                    label="Pulse Rate"
                    unit="BPM"
                    range={VITAL_RANGES.pulse}
                    register={register}
                    name="pulse"
                    error={errors.pulse}
                    value={watchedValues.pulse}
                  />
                  <VitalInput
                    label="Temperature"
                    unit="°F"
                    range={VITAL_RANGES.temperature}
                    register={register}
                    name="temperature"
                    error={errors.temperature}
                    value={watchedValues.temperature}
                  />
                  <VitalInput
                    label="Weight"
                    unit="KG"
                    range={VITAL_RANGES.weight}
                    register={register}
                    name="weight"
                    error={errors.weight}
                    value={watchedValues.weight}
                  />
                  <VitalInput
                    label="SPO2"
                    unit="%"
                    range={VITAL_RANGES.spo2}
                    register={register}
                    name="spo2"
                    error={errors.spo2}
                    value={watchedValues.spo2}
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-100">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-xl shadow-sm transition-all cursor-pointer"
                  >
                    <CheckCircle2 size={18} />
                    Save Vitals & Send to Doctor
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
