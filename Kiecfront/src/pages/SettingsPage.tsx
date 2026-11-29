export default function SettingsPage() {
  return (
    <div>
      <div className="mb-6"><p className="text-sm text-slate-500">Administration</p><h1 className="mt-1 text-2xl font-semibold text-slate-900">Settings</h1></div>
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">System configuration</h2>
        <p className="mt-2 max-w-xl text-sm text-slate-500">Application settings should be enabled only when the backend provides implemented settings endpoints.</p>
      </div>
    </div>
  );
}
