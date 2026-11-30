import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { studentsService } from '../services/students.service';
import type { Student } from '../types/api';
import { useStudentDocuments, useDocumentMutations } from '../hooks/useDocuments';
import { getApiErrorMessage } from '../services/apiClient';

export default function StudentDetailPage() {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);
  const [error, setError] = useState('');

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
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-blue-600 text-2xl font-semibold text-white">{student.username.slice(0, 1).toUpperCase()}</div>
            <h1 className="mt-4 text-xl font-semibold text-slate-900">{student.username}</h1>
            <p className="mt-1 text-sm text-slate-500">{student.email}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 font-semibold text-slate-900">Personal information</h2>
            <dl className="grid gap-5 sm:grid-cols-2">
              {[['Email', student.email], ['Phone', student.phone], ['Date of birth', student.dateOfBirth], ['Nationality', student.nationality], ['Address', student.address], ['Preferred country', student.firstChoiceCountry], ['Preferred course', student.preferredCourse], ['Preferred intake', student.preferredIntake]].map(([label, value]) => (
                <div key={label as string}><dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</dt><dd className="mt-1 text-sm text-slate-800">{value ?? '—'}</dd></div>
              ))}
            </dl>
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
