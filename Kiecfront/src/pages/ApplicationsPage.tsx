import { useEffect, useState } from 'react';
import { applicationsService } from '../services/applications.service';
import type { Application } from '../types/api';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    void applicationsService.list()
      .then(setApplications)
      .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Unable to load applications.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6"><p className="text-sm text-slate-500">Visa and admissions</p><h1 className="mt-1 text-2xl font-semibold text-slate-900">Applications</h1></div>
      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? <div className="p-8 text-center text-sm text-slate-500">Loading applications...</div> : applications.length === 0 ? <div className="p-10 text-center text-sm text-slate-500">No applications found.</div> : (
          <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Country</th><th className="px-5 py-3">University</th><th className="px-5 py-3">Course</th><th className="px-5 py-3">Status</th></tr></thead><tbody className="divide-y divide-slate-100">{applications.map((application) => <tr key={application.id}><td className="px-5 py-4 font-medium">{application.country}</td><td className="px-5 py-4 text-slate-600">{application.university ?? '—'}</td><td className="px-5 py-4 text-slate-600">{application.course ?? '—'}</td><td className="px-5 py-4"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">{application.status ?? 'Pending'}</span></td></tr>)}</tbody></table></div>
        )}
      </div>
    </div>
  );
}
