import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { studentsService } from '../services/students.service';
import type { Student } from '../types/api';

export default function StudentDetailPage() {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    void studentsService.get(id).then(setStudent).catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Unable to load student.'));
  }, [id]);

  return (
    <div>
      <Link to="/students" className="mb-5 flex items-center gap-2 text-sm font-medium text-slate-600"><ArrowLeft size={17} /> Back to students</Link>
      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {!student && !error && <div className="h-56 animate-pulse rounded-xl bg-slate-200" />}
      {student && (
        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-blue-600 text-2xl font-semibold text-white">{student.firstName.slice(0, 1)}{student.lastName.slice(0, 1)}</div>
            <h1 className="mt-4 text-xl font-semibold text-slate-900">{[student.firstName, student.middleName, student.lastName].filter(Boolean).join(' ')}</h1>
            <p className="mt-1 text-sm text-slate-500">{student.email}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 font-semibold text-slate-900">Personal information</h2>
            <dl className="grid gap-5 sm:grid-cols-2">
              {[['First name', student.firstName], ['Last name', student.lastName], ['Email', student.email], ['Phone', student.phone], ['Course', student.course], ['Status', student.status]].map(([label, value]) => (
                <div key={label as string}><dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</dt><dd className="mt-1 text-sm text-slate-800">{value ?? '—'}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
