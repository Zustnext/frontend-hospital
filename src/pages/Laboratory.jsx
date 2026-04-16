import { useState } from 'react';
import { FlaskConical, CheckCircle2, Clock, FileText, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import usePatientStore from '../store/usePatientStore';
import { PATIENT_STATUS } from '../utils/constants';
import { filterBySearch, formatDateTime } from '../utils/helpers';
import SearchBar from '../components/ui/SearchBar';

export default function Laboratory() {
  const [search, setSearch] = useState('');
  const [editingOrder, setEditingOrder] = useState(null);
  const [findings, setFindings] = useState('');
  const [cost, setCost] = useState('');

  const patients = usePatientStore((s) => s.patients);
  const updateLabResult = usePatientStore((s) => s.updateLabResult);

  // Get all patients with pending lab orders
  const labPatients = patients.filter(
    (p) => p.labOrders && p.labOrders.some((o) => o.status === 'pending')
  );
  const filteredPatients = filterBySearch(labPatients, search, ['name', 'id']);

  // All pending orders flat
  const allPendingOrders = [];
  patients.forEach((p) => {
    (p.labOrders || []).forEach((order) => {
      if (order.status === 'pending') {
        allPendingOrders.push({ ...order, patientName: p.name, patientAge: p.age });
      }
    });
  });

  // All completed orders
  const allCompletedOrders = [];
  patients.forEach((p) => {
    (p.labOrders || []).forEach((order) => {
      if (order.status === 'completed') {
        allCompletedOrders.push({ ...order, patientName: p.name });
      }
    });
  });

  const handleSubmitResult = (patientId, orderId) => {
    if (!findings.trim()) {
      toast.error('Please enter findings', { style: { borderRadius: '12px' } });
      return;
    }
    updateLabResult(patientId, orderId, findings, cost || '0');
    toast.success('Lab result submitted!', {
      style: { borderRadius: '12px', background: '#faf5ff', color: '#6b21a8', border: '1px solid #e9d5ff' },
    });
    setEditingOrder(null);
    setFindings('');
    setCost('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Laboratory</h2>
        <p className="text-sm text-gray-500 mt-0.5">View pending orders and submit test results</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center">
              <Clock size={20} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{allPendingOrders.length}</p>
              <p className="text-xs text-gray-500">Pending Orders</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
              <CheckCircle2 size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{allCompletedOrders.length}</p>
              <p className="text-xs text-gray-500">Completed</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
              <FlaskConical size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{labPatients.length}</p>
              <p className="text-xs text-gray-500">Patients in Lab</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md">
        <SearchBar value={search} onChange={setSearch} placeholder="Search lab orders..." />
      </div>

      {/* Pending Orders */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-900">Pending Lab Orders</h3>
        </div>
        {allPendingOrders.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <FlaskConical size={40} className="mx-auto mb-3 opacity-50" />
            <p className="text-sm">No pending lab orders</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filteredPatients.map((patient) =>
              patient.labOrders
                .filter((o) => o.status === 'pending')
                .map((order) => (
                  <div key={order.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-sm font-semibold text-purple-700">
                          {patient.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{patient.name}</p>
                          <p className="text-xs text-gray-400">{patient.id} • {patient.age}y</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{order.testName}</p>
                        <p className="text-xs text-gray-400">{formatDateTime(order.orderedAt)}</p>
                      </div>
                    </div>

                    {editingOrder === order.id ? (
                      <div className="mt-4 p-4 bg-purple-50/50 rounded-xl space-y-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            <FileText size={12} className="inline mr-1" />
                            Result Findings
                          </label>
                          <textarea
                            value={findings}
                            onChange={(e) => setFindings(e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 resize-none"
                            placeholder="Enter test results / findings..."
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            <DollarSign size={12} className="inline mr-1" />
                            Service Cost (₹)
                          </label>
                          <input
                            type="text"
                            value={cost}
                            onChange={(e) => setCost(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                            placeholder={String(order.cost)}
                          />
                        </div>
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => setEditingOrder(null)}
                            className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSubmitResult(patient.id, order.id)}
                            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-xl transition-all cursor-pointer"
                          >
                            Submit Result
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3">
                        <button
                          onClick={() => {
                            setEditingOrder(order.id);
                            setFindings('');
                            setCost(String(order.cost));
                          }}
                          className="text-sm text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                        >
                          Enter Results →
                        </button>
                      </div>
                    )}
                  </div>
                ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
