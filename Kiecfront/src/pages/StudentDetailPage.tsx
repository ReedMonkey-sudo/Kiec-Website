import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Pencil, Save, X } from 'lucide-react';
import { studentsService } from '../services/students.service';
import type { Student } from '../types/api';
import { useStudentDocuments, useDocumentMutations } from '../hooks/useDocuments';
import { useStudentMutations } from '../hooks/useStudents';
import { getApiErrorMessage } from '../services/apiClient';

type StudentDetailKey = Exclude<keyof Student, 'id' | 'username' | 'email' | 'phone' | 'createdAt' | 'updatedAt'>;
type StudentDetailField = { key: StudentDetailKey; label: string; type?: 'text' | 'date' | 'number' | 'textarea'; step?: string };
type StudentDetailGroup = { label: string; fields: StudentDetailField[] };

const detailGroups: StudentDetailGroup[] = [
  {
    label: 'Personal details',
    fields: [
      { key: 'dateOfBirth', label: 'Date of birth', type: 'date' },
      { key: 'gender', label: 'Gender' },
      { key: 'nationality', label: 'Nationality' },
      { key: 'location', label: 'Location' },
      { key: 'country', label: 'Country' },
      { key: 'city', label: 'City' },
      { key: 'address', label: 'Address', type: 'textarea' },
      { key: 'maritalStatus', label: 'Marital status' },
      { key: 'photo', label: 'Profile photo URL' },
      { key: 'legalPhoto', label: 'Legal photo URL' },
    ],
  },
  {
    label: 'Family and contacts',
    fields: [
      { key: 'fatherName', label: "Father's name" },
      { key: 'fatherOccupation', label: "Father's occupation" },
      { key: 'fatherContact', label: "Father's contact", type: 'text' },
      { key: 'motherName', label: "Mother's name" },
      { key: 'motherOccupation', label: "Mother's occupation" },
      { key: 'motherContact', label: "Mother's contact", type: 'text' },
      { key: 'guardianName', label: "Guardian's name" },
      { key: 'guardianOccupation', label: "Guardian's occupation" },
      { key: 'guardianContact', label: "Guardian's contact", type: 'text' },
    ],
  },
  {
    label: 'Financial details',
    fields: [
      { key: 'annualFamilyIncome', label: 'Annual family income', type: 'number', step: 'any' },
      { key: 'incomeCurrency', label: 'Income currency' },
      { key: 'sponsorName', label: 'Sponsor name' },
      { key: 'sponsorRelationship', label: 'Sponsor relationship' },
      { key: 'sponsorOccupation', label: 'Sponsor occupation' },
      { key: 'sponsorAnnualIncome', label: 'Sponsor annual income', type: 'number', step: 'any' },
      { key: 'estimatedBudget', label: 'Estimated budget', type: 'number', step: 'any' },
      { key: 'budgetCurrency', label: 'Budget currency' },
    ],
  },
  {
    label: 'Education',
    fields: [
      { key: 'highestEducation', label: 'Highest education' },
      { key: 'institutionName', label: 'Institution name' },
      { key: 'educationBoard', label: 'Education board' },
      { key: 'graduationYear', label: 'Graduation year', type: 'number', step: '1' },
      { key: 'academicPercentage', label: 'Academic percentage', type: 'number', step: 'any' },
      { key: 'academicGpa', label: 'Academic GPA', type: 'number', step: 'any' },
    ],
  },
  {
    label: 'Study preferences',
    fields: [
      { key: 'firstChoiceCountry', label: 'First-choice country' },
      { key: 'secondChoiceCountry', label: 'Second-choice country' },
      { key: 'thirdChoiceCountry', label: 'Third-choice country' },
      { key: 'preferredCourse', label: 'Preferred course' },
      { key: 'secondPreferredCourse', label: 'Second preferred course' },
      { key: 'preferredStudyLevel', label: 'Preferred study level' },
      { key: 'preferredIntake', label: 'Preferred intake' },
    ],
  },
];

function getStudentDetailValue(student: Student, key: StudentDetailKey): string {
  const value = student[key];
  return value == null ? '' : String(value);
}

export default function StudentDetailPage() {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Partial<Record<StudentDetailKey, string>>>({});
  const [saveError, setSaveError] = useState('');
  const studentMutations = useStudentMutations();

  useEffect(() => {
    const studentId = Number(id);
    if (!Number.isInteger(studentId) || studentId <= 0) {
      setError('Invalid student ID.');
      return;
    }
    void studentsService.get(studentId).then(setStudent).catch((requestError: unknown) => setError(getApiErrorMessage(requestError, 'Unable to load student.')));
  }, [id]);
  const studentId = Number(id);
  const validStudentId = Number.isInteger(studentId) && studentId > 0 ? studentId : 0;
  const documentsQuery = useStudentDocuments(validStudentId);
  const documentMutations = useDocumentMutations(validStudentId);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const startEditing = () => {
    if (!student) return;
    const values: Partial<Record<StudentDetailKey, string>> = {};
    for (const group of detailGroups) {
      for (const field of group.fields) values[field.key] = getStudentDetailValue(student, field.key);
    }
    setForm(values);
    setSaveError('');
    setEditing(true);
  };

  const saveDetails = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validStudentId || !student) return;

    const changes: Partial<Student> = {};
    for (const group of detailGroups) {
      for (const field of group.fields) {
        const value = form[field.key]?.trim() ?? '';
        const parsedValue = value === ''
          ? null
          : field.type === 'number'
            ? Number(value)
            : value;
        Object.assign(changes, { [field.key]: parsedValue });
      }
    }

    setSaveError('');
    try {
      const updatedStudent = await studentMutations.update.mutateAsync({ id: validStudentId, changes });
      setStudent(updatedStudent);
      setEditing(false);
    } catch (requestError) {
      setSaveError(getApiErrorMessage(requestError, 'Unable to save student details.'));
    }
  };

  const upload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !validStudentId) return;
    setUploadError('');
    setUploading(true);
    try {
      await documentMutations.upload.mutateAsync({ file, title: file.name });
    } catch (requestError) {
      setUploadError(getApiErrorMessage(requestError, 'Unable to upload document.'));
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  return (
    <div>
      <Link to="/students" className="mb-5 flex items-center gap-2 text-sm font-medium text-slate-600"><ArrowLeft size={17} /> Back to students</Link>
      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {!student && !error && <div className="h-56 animate-pulse rounded-xl bg-slate-200" />}
      {student && (
        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
            {student.photo ? (
              <img src={student.photo} alt="" className="mx-auto h-20 w-20 rounded-full object-cover" />
            ) : (
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-blue-600 text-2xl font-semibold text-white">{student.username.slice(0, 1).toUpperCase()}</div>
            )}
            <h1 className="mt-4 text-xl font-semibold text-slate-900">{student.username}</h1>
            <p className="mt-1 text-sm text-slate-500">{student.email}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-semibold text-slate-900">Personal information</h2>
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
                            ) : (
                              <input type={field.type ?? 'text'} step={field.step} value={form[field.key] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600" />
                            )}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                </div>
                <div className="mt-6 flex justify-end gap-2">
                  <button type="button" onClick={() => { setEditing(false); setSaveError(''); }} className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700"><X size={15} /> Cancel</button>
                  <button type="submit" disabled={studentMutations.update.isPending} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"><Save size={15} /> {studentMutations.update.isPending ? 'Saving...' : 'Save details'}</button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <dl className="grid gap-5 sm:grid-cols-2">
                  {[['Email', student.email], ['Phone', student.phone]].map(([label, value]) => (
                    <div key={label}><dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</dt><dd className="mt-1 text-sm text-slate-800">{value || '—'}</dd></div>
                  ))}
                </dl>
                {detailGroups.map((group) => (
                  <section key={group.label}>
                    <h3 className="mb-3 text-sm font-semibold text-slate-800">{group.label}</h3>
                    <dl className="grid gap-5 sm:grid-cols-2">
                      {group.fields.map((field) => (
                        <div key={field.key}>
                          <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{field.label}</dt>
                          <dd className="mt-1 break-words text-sm text-slate-800">
                            {field.key === 'legalPhoto' && student[field.key] ? (
                              <a href={String(student[field.key])} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">Open legal photo</a>
                            ) : student[field.key] ?? '—'}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {student && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Documents</h2>
            <label className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
              {uploading ? 'Uploading...' : 'Upload document'}
              <input className="hidden" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" onChange={upload} disabled={uploading} />
            </label>
          </div>
          {uploadError && <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{uploadError}</div>}
          {documentsQuery.isLoading ? (
            <div className="py-6 text-center text-sm text-slate-500">Loading documents...</div>
          ) : documentsQuery.data?.length ? (
            <div className="divide-y divide-slate-100">
              {documentsQuery.data.map((document) => (
                <div key={document.id} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-slate-900">{document.title}</div>
                    <div className="text-xs text-slate-500">{document.mimeType} · {(document.fileSize / 1024).toFixed(1)} KB</div>
                  </div>
                  <a href={document.fileUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-3 py-2 text-sm">Open</a>
                  <button onClick={() => void documentMutations.remove.mutateAsync(document.id)} className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600">Delete</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center text-sm text-slate-500">No documents uploaded.</div>
          )}
        </div>
      )}
    </div>
  );
}
