import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <div className="grid min-h-[60vh] place-items-center text-center"><div><h1 className="text-5xl font-semibold text-slate-300">404</h1><p className="mt-3 text-slate-600">The page you requested could not be found.</p><Link to="/dashboard" className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">Go to dashboard</Link></div></div>;
}
