import { useEffect, useState } from 'react';
import { apiClient, unwrap } from '../services/apiClient';
import type { User } from '../types/api';

export default function StaffPage() {
  const [staff, setStaff] = useState<User[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void apiClient.get('/users')
      .then((response) => setStaff(unwrap<{ items: User[] }>(response).items))
      .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Unable to load staff.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6"><p className="text-sm text-slate-500">Administration</p><h1 className="mt-1 text-2xl font-semibold text-slate-900">Staff</h1></div>
      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">{loading ? <div className="p-8 text-center text-sm text-slate-500">Loading staff...</div> : staff.length === 0 ? <div className="p-10 text-center text-sm text-slate-500">No staff accounts found.</div> : <div className="divide-y divide-slate-100">{staff.map((member) => <div key={member.id} className="flex items-center gap-3 px-5 py-4"><div className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-sm font-semibold text-white">{member.email.slice(0, 1).toUpperCase()}</div><div><div className="text-sm font-medium text-slate-900">{[member.firstName, member.lastName].filter(Boolean).join(' ') || member.email}</div><div className="text-xs text-slate-500">{member.email}</div></div><span className="ml-auto rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">Staff</span></div>)}</div>}</div>
    </div>
  );
}
