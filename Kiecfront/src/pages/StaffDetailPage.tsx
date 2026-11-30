import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Save, X } from 'lucide-react';
import type { StaffAccount } from '../types/api';
import { useStaffMutations } from '../hooks/useStaff';
import { getApiErrorMessage } from '../services/apiClient';
import { staffService, type StaffUpdateInput } from '../services/staff.service';

type StaffDetailKey = Exclude<keyof StaffAccount, 'id' | 'createdAt' | 'updatedAt'>;
type StaffDetailField = { key: StaffDetailKey; label: string; type?: 'text' | 'date' | 'number' | 'textarea' | 'boolean' };
type StaffDetailGroup = { label: string; fields: StaffDetailField[] };

const detailGroups: StaffDetailGroup[] = [
  {
    label: 'Contact information',
    fields: [
      { key: 'staffCode', label: 'Staff code' },
      { key: 'firstName', label: 'First name' },
      { key: 'lastName', label: 'Last name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'alternativePhone', label: 'Alternative phone' },
      { key: 'gender', label: 'Gender' },
      { key: 'dateOfBirth', label: 'Date of birth', type: 'date' },
      { key: 'address', label: 'Address', type: 'textarea' },
      { key: 'city', label: 'City' },
      { key: 'country', label: 'Country' },
      { key: 'profilePhoto', label: 'Profile photo URL' },
    ],
  },
  {
    label: 'Employment',
    fields: [
      { key: 'designation', label: 'Designation' },
      { key: 'department', label: 'Department' },
      { key: 'role', label: 'Role' },
      { key: 'employmentStatus', label: 'Employment status' },
      { key: 'employmentType', label: 'Employment type' },
      { key: 'joiningDate', label: 'Joining date', type: 'date' },
      { key: 'leavingDate', label: 'Leaving date', type: 'date' },
      { key: 'managerId', label: 'Manager ID', type: 'number' },
      { key: 'accountStatus', label: 'Account active', type: 'boolean' },
      { key: 'isEmailVerified', label: 'Email verified', type: 'boolean' },
    ],
  },
  {
    label: 'Expertise and notes',
    fields: [
      { key: 'specialization', label: 'Specialization' },
      { key: 'assignedCountries', label: 'Assigned countries' },
      { key: 'languages', label: 'Languages' },
      { key: 'experienceYears', label: 'Experience (years)', type: 'number' },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },
  {
    label: 'Emergency contact',
    fields: [
      { key: 'emergencyContactName', label: 'Contact name' },
      { key: 'emergencyContactPhone', label: 'Contact phone' },
    ],
  },
];

function getFieldValue(staff: StaffAccount, key: StaffDetailKey): string {
  const value = staff[key];
  return value == null ? '' : String(value);
}

export default function StaffDetailPage() {
  const { id } = useParams();
  const [staff, setStaff] = useState<StaffAccount | null>(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Partial<Record<StaffDetailKey, string>>>({});
  const [saveError, setSaveError] = useState('');
  const mutations = useStaffMutations();

  useEffect(() => {
    const staffId = Number(id);
    if (!Number.isInteger(staffId) || staffId <= 0) {
      setError('Invalid staff ID.');
      return;
    }
    void staffService.get(staffId)
      .then(setStaff)
      .catch((requestError: unknown) => setError(getApiErrorMessage(requestError, 'Unable to load staff details.')));
  }, [id]);

  const staffId = Number(id);
  const validStaffId = Number.isInteger(staffId) && staffId > 0 ? staffId : 0;

  const startEditing = () => {
    if (!staff) return;
    const values: Partial<Record<StaffDetailKey, string>> = {};
    for (const group of detailGroups) {
      for (const field of group.fields) values[field.key] = getFieldValue(staff, field.key);
    }
    setForm(values);
    setSaveError('');
    setEditing(true);
  };

  const saveDetails = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validStaffId || !staff) return;

    const changes: StaffUpdateInput = {};
    for (const group of detailGroups) {
      for (const field of group.fields) {
        const value = form[field.key]?.trim() ?? '';
        const parsedValue = value === ''
          ? null
          : field.type === 'number'
            ? Number(value)
            : field.type === 'boolean'
              ? value === 'true'
              : value;
        Object.assign(changes, { [field.key]: parsedValue });
      }
    }

    setSaveError('');
    try {
      const updatedStaff = await mutations.update.mutateAsync({ id: validStaffId, changes });
      setStaff(updatedStaff);
      setEditing(false);
    } catch (requestError) {
      setSaveError(getApiErrorMessage(requestError, 'Unable to save staff details.'));
    }
  };

  const fullName = [staff?.firstName, staff?.lastName].filter(Boolean).join(' ');

  return (
    <div>
      <Link to="/staff" className="mb-5 flex items-center gap-2 text-sm font-medium text-slate-600"><ArrowLeft size={17} /> Back to staff</Link>
      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {!staff && !error && <div className="h-56 animate-pulse rounded-xl bg-slate-200" />}
      {staff && (
        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
            {staff.profilePhoto ? (
              <img src={staff.profilePhoto} alt="" className="mx-auto h-20 w-20 rounded-full object-cover" />
            ) : (
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-blue-600 text-2xl font-semibold text-white">{staff.firstName.slice(0, 1).toUpperCase()}</div>
            )}
            <h1 className="mt-4 text-xl font-semibold text-slate-900">{fullName}</h1>
            <p className="mt-1 text-sm text-slate-500">{staff.staffCode}</p>
            <p className="mt-1 text-sm text-slate-500">{staff.email}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-semibold text-slate-900">Staff information</h2>
              {!editing && <button type="button" onClick={startEditing} className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><Pencil size={15} /> Edit details</button>}
            </div>
            {editing ? (
              <form onSubmit={saveDetails}>
                {saveError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{saveError}</div>}
                <div className="space-y-6">
                  {detailGroups.map((group) => (
                    <fieldset key={group.label}>
                      <legend className="mb-3 text-sm font-semibold text-slate-800">{group.label}</legend>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {group.fields.map((field) => (
                          <label key={field.key} className={`text-sm font-medium text-slate-700 ${field.type === 'textarea' ? 'sm:col-span-2' : ''}`}>
                            {field.label}
                            {field.type === 'textarea' ? (
                              <textarea value={form[field.key] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} rows={3} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600" />
                            ) : field.type === 'boolean' ? (
                              <select value={form[field.key] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600">
                                <option value="">Not set</option>
                                <option value="true">Yes</option>
                                <option value="false">No</option>
                              </select>
                            ) : (
                              <input type={field.type ?? 'text'} step={field.type === 'number' ? '1' : undefined} value={form[field.key] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600" />
                            )}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                </div>
                <div className="mt-6 flex justify-end gap-2">
                  <button type="button" onClick={() => { setEditing(false); setSaveError(''); }} className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700"><X size={15} /> Cancel</button>
                  <button type="submit" disabled={mutations.update.isPending} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"><Save size={15} /> {mutations.update.isPending ? 'Saving...' : 'Save details'}</button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                {detailGroups.map((group) => (
                  <section key={group.label}>
                    <h3 className="mb-3 text-sm font-semibold text-slate-800">{group.label}</h3>
                    <dl className="grid gap-5 sm:grid-cols-2">
                      {group.fields.map((field) => {
                        const value = staff[field.key];
                        const displayValue = field.type === 'boolean' && value != null
                          ? value ? 'Yes' : 'No'
                          : value ?? '—';
                        return (
                          <div key={field.key}>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{field.label}</dt>
                            <dd className="mt-1 break-words text-sm text-slate-800">{displayValue}</dd>
                          </div>
                        );
                      })}
                    </dl>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
