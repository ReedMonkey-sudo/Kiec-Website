import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LoaderCircle } from 'lucide-react';
import { authService } from '../services/auth.service';
import { getApiErrorMessage } from '../services/apiClient';
import { toast } from 'sonner';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must contain at least 8 characters'),
});
type FormValues = z.infer<typeof schema>;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const submit = async (values: FormValues) => {
    setServerError('');
    try {
      await authService.createInitialAdmin(values.email, values.password);
      toast.success('Initial admin created. You can now sign in.');
      navigate('/login', { replace: true });
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'Unable to create the initial admin'));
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
          <p className="mt-5 max-w-md text-lg text-slate-300">Set up the secure workspace and manage profiles, applications, documents, and counselling workflows.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={form.handleSubmit(submit)} className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Create initial admin</h2>
          <p className="mt-1 mb-6 text-sm text-slate-500">Available only while no admin account exists</p>
          {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{serverError}</div>}
          <label className="mb-4 block text-sm font-medium text-slate-700">
            Email
            <input type="email" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" {...form.register('email')} />
            {form.formState.errors.email && <span className="mt-1 block text-xs text-red-600">{form.formState.errors.email.message}</span>}
          </label>
          <label className="mb-5 block text-sm font-medium text-slate-700">
            Password
            <input type="password" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" {...form.register('password')} />
            {form.formState.errors.password && <span className="mt-1 block text-xs text-red-600">{form.formState.errors.password.message}</span>}
          </label>
          <button disabled={form.formState.isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
            {form.formState.isSubmitting && <LoaderCircle className="animate-spin" size={17} />} Create account
          </button>
          <p className="mt-4 text-center text-sm text-slate-500">
            Already have an account? <Link className="font-medium text-blue-600 hover:text-blue-700" to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
