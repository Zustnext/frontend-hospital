import {
  Users,
  CalendarCheck,
  FlaskConical,
  BedDouble,
  Pill,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import usePatientStore from '../store/usePatientStore';
import useIPDStore from '../store/useIPDStore';
import { PATIENT_STATUS } from '../utils/constants';
import Badge from '../components/ui/Badge';
import { formatTime } from '../utils/helpers';

const workflowData = [
  { name: 'Mon', patients: 32, discharged: 28 },
  { name: 'Tue', patients: 45, discharged: 40 },
  { name: 'Wed', patients: 38, discharged: 35 },
  { name: 'Thu', patients: 52, discharged: 48 },
  { name: 'Fri', patients: 41, discharged: 36 },
  { name: 'Sat', patients: 28, discharged: 25 },
  { name: 'Sun', patients: 18, discharged: 16 },
];

const departmentData = [
  { name: 'Reception', count: 85, fill: '#3b82f6' },
  { name: 'Nurse', count: 72, fill: '#22c55e' },
  { name: 'Doctor', count: 68, fill: '#a855f7' },
  { name: 'Lab', count: 45, fill: '#f97316' },
  { name: 'Pharmacy', count: 56, fill: '#14b8a6' },
  { name: 'IPD', count: 22, fill: '#ef4444' },
];

export default function Dashboard() {
  const patients = usePatientStore((s) => s.patients);
  const todaysPatients = patients.filter(p => p.registeredAt && p.registeredAt.startsWith(new Date().toISOString().split('T')[0]));
  const beds = useIPDStore((s) => s.beds);
  const occupiedBeds = Object.values(beds).flatMap(wardBeds => wardBeds.filter(b => b.status === 'occupied'));

  const pendingLab = patients.filter((p) => p.status === PATIENT_STATUS.LAB_PENDING).length;
  const pendingPharmacy = patients.filter((p) => p.status === PATIENT_STATUS.PHARMACY_PENDING).length;
  const activeIPD = occupiedBeds.length;

  const kpiCards = [
    {
      title: 'Total Patients',
      value: patients.length,
      change: '+12%',
      trend: 'up',
      icon: Users,
      iconBg: 'bg-primary-50',
      iconColor: 'text-primary-600',
    },
    {
      title: "Today's Visits",
      value: todaysPatients.length,
      change: '+5%',
      trend: 'up',
      icon: CalendarCheck,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      title: 'Pending Lab Tests',
      value: pendingLab,
      change: '-3%',
      trend: 'down',
      icon: FlaskConical,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
    {
      title: 'Active IPD',
      value: activeIPD,
      change: '+2',
      trend: 'up',
      icon: BedDouble,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      title: 'Pharmacy Orders',
      value: pendingPharmacy,
      change: '-1',
      trend: 'down',
      icon: Pill,
      iconBg: 'bg-teal-50',
      iconColor: 'text-teal-600',
    },
  ];

  const recentPatients = patients.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpiCards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl border border-gray-100 p-5 kpi-card-hover shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div
                className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center`}
              >
                <card.icon size={22} className={card.iconColor} />
              </div>
              <span
                className={`flex items-center gap-0.5 text-xs font-medium ${
                  card.trend === 'up' ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {card.trend === 'up' ? (
                  <ArrowUpRight size={14} />
                ) : (
                  <ArrowDownRight size={14} />
                )}
                {card.change}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{card.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workflow Efficiency Line Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Workflow Efficiency</h3>
              <p className="text-xs text-gray-400 mt-0.5">Patient flow this week</p>
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-medium">
              <TrendingUp size={14} />
              +8.2%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={workflowData}>
              <defs>
                <linearGradient id="gradientPatients" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradientDischarged" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="patients" stroke="#3b82f6" fill="url(#gradientPatients)" strokeWidth={2} isAnimationActive={false} />
              <Area type="monotone" dataKey="discharged" stroke="#22c55e" fill="url(#gradientDischarged)" strokeWidth={2} isAnimationActive={false} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Performance Bar Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Department Performance</h3>
              <p className="text-xs text-gray-400 mt-0.5">Patient count by department</p>
            </div>
            <Activity size={18} className="text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={departmentData} barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                {departmentData.map((entry, index) => (
                  <rect key={index} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Recent Patients</h3>
          <span className="text-xs text-primary-600 font-medium cursor-pointer hover:underline">
            View All
          </span>
        </div>
        {recentPatients.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Users size={40} className="mx-auto mb-3 opacity-50" />
            <p className="text-sm">No patients registered yet</p>
            <p className="text-xs mt-1">Register your first patient from Reception</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Age/Gender
                  </th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentPatients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-xs font-semibold text-primary-700">
                          {patient.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-900">{patient.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-gray-500 font-mono text-xs">
                      {patient.id}
                    </td>
                    <td className="py-3 px-2 text-gray-500">
                      {patient.age} / {patient.gender?.charAt(0)?.toUpperCase()}
                    </td>
                    <td className="py-3 px-2 text-gray-500 text-xs">
                      {formatTime(patient.registeredAt)}
                    </td>
                    <td className="py-3 px-2">
                      <Badge status={patient.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
