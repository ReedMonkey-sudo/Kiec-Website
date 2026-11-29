import { useState } from 'react';
import { Plus, Eye, GripVertical, Trash2 } from 'lucide-react';
import { useDynamicFields, useDynamicFieldMutations, useFieldGroups } from '../hooks/useDynamicFields';
import type { FieldType } from '../types/api';
import DynamicForm from '../features/DynamicForm/DynamicForm';

const fieldTypes: FieldType[] = ['TEXT', 'TEXTAREA', 'NUMBER', 'EMAIL', 'PHONE', 'DATE', 'SELECT', 'RADIO', 'CHECKBOX', 'BOOLEAN', 'IMAGE', 'FILE'];

export default function FieldsPage() {
  const fieldsQuery = useDynamicFields();
  const groupsQuery = useFieldGroups();
  const mutations = useDynamicFieldMutations();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(false);
  const [form, setForm] = useState({ name: '', key: '', type: 'TEXT' as FieldType, required: false, active: true, studentEditable: false, optionsText: '' });
  const fields = fieldsQuery.data ?? [];

  const create = async (event: React.FormEvent) => {
    event.preventDefault();
    const options = form.optionsText
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)
      .map((value) => ({ label: value, value }));
    await mutations.create.mutateAsync({
      name: form.name,
      key: form.key,
      type: form.type,
      required: form.required,
      active: form.active,
      studentEditable: form.studentEditable,
      options,
    });
    setOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-sm text-slate-500">Admin configuration</p><h1 className="mt-1 text-2xl font-semibold text-slate-900">Dynamic field builder</h1></div>
        <div className="flex gap-2"><button onClick={() => setPreview(true)} className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"><Eye size={17} /> Preview</button><button onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={18} /> Add field</button></div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
        <aside className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="px-2 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Field groups</div>
          {groupsQuery.isLoading ? <div className="px-2 py-3 text-sm text-slate-500">Loading...</div> : (groupsQuery.data ?? []).map((group) => <button key={group.id} className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">{group.name}</button>)}
          {(groupsQuery.data?.length ?? 0) === 0 && <div className="px-2 py-3 text-sm text-slate-500">No groups</div>}
        </aside>
        <div className="rounded-xl border border-slate-200 bg-white">
          {fieldsQuery.isLoading ? <div className="p-8 text-center text-sm text-slate-500">Loading fields...</div> : fields.length === 0 ? <div className="p-10 text-center text-sm text-slate-500">No dynamic fields configured.</div> : (
            <div className="divide-y divide-slate-100">
              {fields.map((field) => (
                <div key={field.id} className="flex items-center gap-3 px-4 py-4">
                  <GripVertical size={17} className="text-slate-300" />
                  <div className="min-w-0 flex-1"><div className="font-medium text-slate-900">{field.label ?? field.name}</div><div className="text-xs text-slate-500">{field.key} · {field.type}</div></div>
                  <span className={`rounded-full px-2.5 py-1 text-xs ${field.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{field.active ? 'Active' : 'Inactive'}</span>
                  <button onClick={() => void mutations.remove.mutateAsync(field.id)} className="rounded-md p-2 text-red-500 hover:bg-red-50" aria-label="Deactivate field"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {open && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/30 p-4"><form onSubmit={create} className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"><h2 className="mb-5 text-lg font-semibold">Create dynamic field</h2><div className="grid gap-4 sm:grid-cols-2">{(['name', 'key'] as const).map((field) => <label key={field} className="text-sm font-medium text-slate-700">{field === 'name' ? 'Display label' : 'Field key'}<input required value={form[field]} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>)}</div><label className="mt-4 block text-sm font-medium text-slate-700">Field type<select value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value as FieldType }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5">{fieldTypes.map((type) => <option key={type}>{type}</option>)}</select></label>{['SELECT', 'RADIO', 'CHECKBOX'].includes(form.type) && <label className="mt-4 block text-sm font-medium text-slate-700">Options (comma-separated)<input value={form.optionsText} onChange={(event) => setForm((current) => ({ ...current, optionsText: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>}<div className="mt-4 flex flex-wrap gap-5 text-sm"><label><input type="checkbox" checked={form.required} onChange={(event) => setForm((current) => ({ ...current, required: event.target.checked }))} className="mr-2" />Required</label><label><input type="checkbox" checked={form.studentEditable} onChange={(event) => setForm((current) => ({ ...current, studentEditable: event.target.checked }))} className="mr-2" />Student editable</label></div><div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm">Cancel</button><button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Create</button></div></form></div>}
      {preview && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/30 p-4"><div className="w-full max-w-xl rounded-xl bg-white p-6 shadow-xl"><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold">Form preview</h2><button onClick={() => setPreview(false)} className="text-sm text-slate-500">Close</button></div><DynamicForm fields={fields} onSubmit={() => undefined} submitLabel="Preview only" /></div></div>}
    </div>
  );
}
