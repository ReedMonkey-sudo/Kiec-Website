import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Plus, Search } from 'lucide-react';
import { useStaff, useStaffMutations } from '../hooks/useStaff';
import type { StaffCreateInput } from '../services/staff.service';
import { getApiErrorMessage } from '../services/apiClient';

export default function StaffPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState<StaffCreateInput>({
    staffCode: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
  });
  const { data, isLoading, error } = useStaff({ page, limit: 20, search });
  const mutations = useStaffMutations();
  const staff = data?.items ?? [];
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError('');
    try {
      await mutations.create.mutateAsync(form);
      setCreating(false);
      setForm({ staffCode: '', firstName: '', lastName: '', email: '', phone: '', password: '' });
    } catch (requestError) {
      setFormError(getApiErrorMessage(requestError, 'Unable to create staff account.'));
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div><p className="text-sm text-slate-500">Administration</p><h1 className="mt-1 text-2xl font-semibold text-slate-900">Staff</h1></div>
        <button onClick={() => setCreating(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={18} /> Add staff</button>
      </div>
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
        <Search size={18} className="text-slate-400" />
        <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search staff..." className="w-full border-0 outline-none text-sm" />
      </div>
      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{getApiErrorMessage(error, 'Unable to load staff.')}</div>}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {isLoading ? <div className="p-8 text-center text-sm text-slate-500">Loading staff...</div> : staff.length === 0 ? <div className="p-10 text-center text-sm text-slate-500">No staff accounts found.</div> : (
          <div className="divide-y divide-slate-100">
            {staff.map((member) => (
              <div key={member.id} className="flex items-center gap-3 px-5 py-4">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-sm font-semibold text-white">{member.firstName.slice(0, 1).toUpperCase()}</div>
              <Link to={`/staff/${member.id}`} className="min-w-0 flex-1">
                <div className="text-sm font-medium text-slate-900 hover:text-blue-600">{[member.firstName, member.lastName].filter(Boolean).join(' ')}</div>
                <div className="text-xs text-slate-500">{member.email} · {member.staffCode}</div>
              </Link>
              <Link to={`/staff/${member.id}`} aria-label={`View ${member.firstName}'s details`} className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50"><Eye size={16} /></Link>
                <button onClick={() => void mutations.remove.mutateAsync(member.id)} className="ml-auto rounded-lg border border-red-200 px-3 py-2 text-xs text-red-600">Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
      {data && data.totalPages > 1 && (
        <div className="mt-4 flex justify-end gap-2">
          <button disabled={page <= 1} onClick={() => setPage((current) => current - 1)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:opacity-40">Previous</button>
          <button disabled={page >= data.totalPages} onClick={() => setPage((current) => current + 1)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:opacity-40">Next</button>
        </div>
      )}
      {creating && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/30 p-4">
          <form onSubmit={submit} className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <h2 className="mb-5 text-lg font-semibold">Add staff</h2>
            {formError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{formError}</div>}
            <div className="grid gap-3 sm:grid-cols-2">
              {([
                ['staffCode', 'Staff code', 'text'],
                ['firstName', 'First name', 'text'],
                ['lastName', 'Last name', 'text'],
                ['email', 'Email', 'email'],
                ['phone', 'Phone', 'text'],
                ['password', 'Password', 'password'],
              ] as const).map(([field, label, type]) => (
                <label key={field} className="text-sm font-medium text-slate-700">{label}<input required minLength={field === 'password' ? 8 : undefined} type={type} value={String(form[field] ?? '')} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setCreating(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Cancel</button><button disabled={mutations.create.isPending} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Create</button></div>
          </form>
        </div>
      )}
    </div>
  );
}
