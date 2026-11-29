import { useStudents } from '../hooks/useStudents';
import { useAuthStore } from '../stores/authStore';
import { Users, UserCheck, Clock3, FileCheck2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { data, isLoading } = useStudents();
  const students = data?.items ?? [];
  const cards = [
    { label: 'Total students', value: students.length, icon: Users, color: 'bg-blue-50 text-blue-700' },
    { label: 'Active students', value: students.filter((s) => s.status !== 'INACTIVE').length, icon: UserCheck, color: 'bg-emerald-50 text-emerald-700' },
    { label: 'Pending applications', value: '—', icon: Clock3, color: 'bg-amber-50 text-amber-700' },
    { label: 'Approved applications', value: '—', icon: FileCheck2, color: 'bg-violet-50 text-violet-700' },
  ];

  return (
    <div>
      <div className="mb-6">
        <p className="text-sm text-slate-500">{user?.role?.toLowerCase()} workspace</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Dashboard</h1>
      </div>
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[1, 2, 3, 4].map((i) => <div key={i} className="h-28 animate-pulse rounded-xl bg-slate-200" />)}</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className={`mb-4 grid h-10 w-10 place-items-center rounded-lg ${color}`}><Icon size={20} /></div>
              <div className="text-2xl font-semibold text-slate-900">{value}</div>
              <div className="mt-1 text-sm text-slate-500">{label}</div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">Recently registered students</h2>
          <Link to="/students" className="text-sm font-medium text-blue-600">View all</Link>
        </div>
        {students.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No student records found.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {students.slice(0, 5).map((student) => (
              <Link key={student.id} to={`/students/${student.id}`} className="flex items-center justify-between px-5 py-3 hover:bg-slate-50">
                <div><div className="font-medium text-slate-900">{[student.firstName, student.middleName, student.lastName].filter(Boolean).join(' ')}</div><div className="text-sm text-slate-500">{student.email}</div></div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{student.status ?? 'Active'}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
