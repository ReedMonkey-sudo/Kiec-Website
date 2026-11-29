import { useState } from 'react';
import { Plus, Search, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStudents, useStudentMutations } from '../hooks/useStudents';
import { useAuthStore } from '../stores/authStore';

export default function StudentsPage() {
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', course: '' });
  const user = useAuthStore((state) => state.user);
  const { data, isLoading, error } = useStudents(search ? { search } : undefined);
  const mutations = useStudentMutations();
  const students = data?.items ?? [];
  const canCreate = user?.role === 'ADMIN' || user?.role === 'STAFF';

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    await mutations.create.mutateAsync({
      ...form,
      course: form.course || undefined,
    });
    setCreating(false);
    setForm({ firstName: '', lastName: '', email: '', course: '' });
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-sm text-slate-500">Student directory</p><h1 className="mt-1 text-2xl font-semibold text-slate-900">Students</h1></div>
        {canCreate && <button onClick={() => setCreating(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"><Plus size={18} /> Add student</button>}
      </div>
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
        <Search size={18} className="text-slate-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." className="w-full border-0 outline-none text-sm" />
      </div>
      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">Unable to load students.</div>}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {isLoading ? <div className="p-8 text-center text-sm text-slate-500">Loading students...</div> : students.length === 0 ? <div className="p-10 text-center text-sm text-slate-500">No students found.</div> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Student</th><th className="px-5 py-3">Email</th><th className="px-5 py-3">Course</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-900">{[student.firstName, student.middleName, student.lastName].filter(Boolean).join(' ')}</td>
                    <td className="px-5 py-4 text-slate-600">{student.email}</td>
                    <td className="px-5 py-4 text-slate-600">{student.course ?? '—'}</td>
                    <td className="px-5 py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{student.status ?? 'Active'}</span></td>
                    <td className="px-5 py-4"><div className="flex justify-end gap-1"><Link to={`/students/${student.id}`} className="rounded-md p-2 text-slate-500 hover:bg-slate-100" aria-label="View student"><Eye size={17} /></Link>{user?.role === 'ADMIN' && <button onClick={() => void mutations.remove.mutateAsync(student.id)} className="rounded-md p-2 text-red-500 hover:bg-red-50" aria-label="Delete student"><Trash2 size={17} /></button>}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {creating && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/30 p-4">
          <form onSubmit={submit} className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">Add student</h2>
            <div className="grid grid-cols-2 gap-3">
              {(['firstName', 'lastName', 'email', 'course'] as const).map((field) => (
                <label key={field} className={`text-sm font-medium text-slate-700 ${field === 'email' || field === 'course' ? 'col-span-2' : ''}`}>
                  {field === 'firstName' ? 'First name' : field === 'lastName' ? 'Last name' : field[0].toUpperCase() + field.slice(1)}
                  <input required={field !== 'course'} type={field === 'email' ? 'email' : 'text'} value={form[field]} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600" />
                </label>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setCreating(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Cancel</button><button disabled={mutations.create.isPending} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Create</button></div>
          </form>
        </div>
      )}
    </div>
  );
}
