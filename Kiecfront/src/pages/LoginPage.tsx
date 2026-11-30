import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, LoaderCircle } from 'lucide-react';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../stores/authStore';
import { getApiErrorMessage } from '../services/apiClient';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});
type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');
  const [accountType, setAccountType] = useState<'staff' | 'admin'>('staff');
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (values: FormValues) => {
    setServerError('');
    try {
      if (accountType === 'admin') {
        const auth = await authService.loginAdmin(values.email, values.password);
        setSession({ id: auth.user.id, email: auth.user.email, role: 'ADMIN' }, auth.token);
      } else {
        const auth = await authService.loginStaff(values.email, values.password);
        setSession(
          {
            id: auth.staff.id,
            email: auth.staff.email,
            role: 'STAFF',
            firstName: auth.staff.firstName,
            lastName: auth.staff.lastName,
          },
          auth.token,
        );
      }
      const from = (location.state as { from?: Location })?.from?.pathname;
      navigate(from ?? '/dashboard', { replace: true });
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'Login failed'));
    }
  };

  return (
    <div className="grid min-h-screen bg-[#f5f7fb] lg:grid-cols-[1fr_440px]">
      <div className="hidden items-center justify-center bg-slate-950 p-12 lg:flex">
        <div className="max-w-xl text-white">
          <div className="mb-8 flex items-center gap-3 text-xl font-semibold">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600"><GraduationCap /></span>
            KIEC
          </div>
          <h1 className="text-5xl font-semibold leading-tight">Student management, clearly organized.</h1>
          <p className="mt-5 max-w-md text-lg text-slate-300">Manage profiles, applications, documents, and counselling workflows from one secure workspace.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={form.handleSubmit(submit)} className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
          <p className="mt-1 mb-6 text-sm text-slate-500">Sign in to continue</p>
          {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{serverError}</div>}
          <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
            {(['staff', 'admin'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setAccountType(type)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${accountType === type ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
              >
                {type === 'staff' ? 'Staff' : 'Admin'}
              </button>
            ))}
          </div>
          <label className="mb-4 block text-sm font-medium text-slate-700">
            Email
            <input className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" type="email" {...form.register('email')} />
            {form.formState.errors.email && <span className="mt-1 block text-xs text-red-600">{form.formState.errors.email.message}</span>}
          </label>
          <label className="mb-5 block text-sm font-medium text-slate-700">
            Password
            <input className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" type="password" {...form.register('password')} />
            {form.formState.errors.password && <span className="mt-1 block text-xs text-red-600">{form.formState.errors.password.message}</span>}
          </label>
          <button disabled={form.formState.isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
            {form.formState.isSubmitting && <LoaderCircle className="animate-spin" size={17} />} Sign in
          </button>
          <p className="mt-4 text-center text-sm text-slate-500">
            No admin account yet?{' '}
            <Link className="font-medium text-blue-600 hover:text-blue-700" to="/register">
              Create initial admin
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
