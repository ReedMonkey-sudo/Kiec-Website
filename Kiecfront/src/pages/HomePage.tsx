import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  Globe2,
  Users,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

const features = [
  {
    icon: Users,
    title: 'Student records',
    description: 'Keep every profile, assignment and enquiry organised in one secure workspace.',
  },
  {
    icon: FileCheck2,
    title: 'Application tracking',
    description: 'Follow each application from enquiry through offer and enrolment with clear statuses.',
  },
  {
    icon: BarChart3,
    title: 'Actionable insights',
    description: 'See performance at a glance with timely summaries for teams and leadership.',
  },
];

export default function HomePage() {
  const user = useAuthStore((state) => state.user);
  const clearSession = useAuthStore((state) => state.clearSession);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-900">
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5 font-semibold text-slate-950">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2457d6] text-white shadow-sm">
              <GraduationCap size={21} />
            </span>
            <span>
              <span className="block text-[15px] leading-4">KIEC</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                Lalitpur
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-slate-950">Services</a>
            <a href="#workflow" className="transition hover:text-slate-950">Workflow</a>
            <a href="#support" className="transition hover:text-slate-950">Support</a>
          </nav>
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={clearSession}
                className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Sign in
            </Link>
          )}
        </div>
      </header>

      <main>
        <section className="relative">
          <div className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(circle_at_78%_18%,rgba(37,99,235,.12),transparent_27%),radial-gradient(circle_at_14%_68%,rgba(14,165,233,.09),transparent_24%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Education management platform
              </div>
              <h1 className="text-[44px] font-semibold leading-[1.05] tracking-[-0.04em] text-slate-950 sm:text-[58px] lg:text-[64px]">
                Move every student journey forward.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                One professional workspace for student counselling, applications,
                documents and team performance.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={user ? '/dashboard' : '/login'}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2457d6] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(37,87,214,.22)] transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  {user ? 'Go to dashboard' : 'Access workspace'}
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-400"
                >
                  Explore services
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" /> Role-based access</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" /> Secure records</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[570px]">
              <div className="absolute -inset-5 rounded-[32px] bg-blue-100/60 blur-2xl" />
              <div className="relative rounded-[20px] border border-slate-200 bg-white p-3 shadow-[0_30px_70px_rgba(15,23,42,.12)]">
                <div className="rounded-[14px] border border-slate-200 bg-[#f8fafc]">
                  <div className="flex h-11 items-center justify-between border-b border-slate-200 px-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Student overview</span>
                  </div>
                  <div className="grid grid-cols-[88px_1fr] min-h-[390px]">
                    <aside className="border-r border-slate-200 bg-white p-3">
                      <div className="mb-5 grid h-9 w-9 place-items-center rounded-lg bg-[#2457d6] text-white">
                        <GraduationCap size={18} />
                      </div>
                      {[0, 1, 2, 3].map((item) => (
                        <div key={item} className={`mb-2 h-8 rounded-md ${item === 0 ? 'bg-blue-50' : ''}`}>
                          <div className={`mx-2 h-full w-5 rounded ${item === 0 ? 'bg-blue-500' : 'bg-slate-200'}`} />
                        </div>
                      ))}
                    </aside>
                    <div className="p-5 sm:p-6">
                      <div className="mb-5 flex items-start justify-between">
                        <div>
                          <div className="h-3 w-24 rounded bg-slate-300" />
                          <div className="mt-2 h-2 w-36 rounded bg-slate-200" />
                        </div>
                        <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-xs font-semibold text-white">KS</div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          ['Active students', '248', 'bg-blue-50'],
                          ['Applications', '64', 'bg-emerald-50'],
                        ].map(([label, value, colour]) => (
                          <div key={label} className="rounded-xl border border-slate-200 bg-white p-3">
                            <div className={`mb-3 h-7 w-7 rounded-lg ${colour}`} />
                            <div className="text-xl font-semibold text-slate-900">{value}</div>
                            <div className="mt-1 text-[10px] text-slate-500">{label}</div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="h-3 w-28 rounded bg-slate-300" />
                          <div className="h-5 w-12 rounded-full bg-slate-100" />
                        </div>
                        <div className="flex h-32 items-end gap-2 border-b border-l border-slate-200 px-2">
                          {[42, 68, 54, 82, 64, 92, 74, 88].map((height, index) => (
                            <div key={index} className="flex-1 rounded-t-sm bg-blue-500/80" style={{ height: `${height}%` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:flex">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                  <Globe2 size={18} />
                </span>
                <div>
                  <div className="text-xs font-semibold text-slate-900">Application progress</div>
                  <div className="mt-0.5 text-[10px] text-slate-500">Updated just now</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Built for education teams</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Everything needed to manage the student journey.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {features.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(15,23,42,.07)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={21} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-8 rounded-3xl bg-slate-950 px-6 py-10 text-white sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">One connected workflow</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                Bring counselling, applications and records into one clear process.
              </h2>
            </div>
            <Link
              to={user ? '/dashboard' : '/login'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
            >
              Open workspace <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <footer id="support" className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© {new Date().getFullYear()} KIEC Lalitpur</span>
          <span>Student Management System</span>
        </div>
      </footer>
    </div>
  );
}
