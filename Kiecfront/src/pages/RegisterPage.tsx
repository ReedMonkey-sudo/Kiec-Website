import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../stores/authStore';
import { getErrorMessage } from '../lib/utils';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(12, 'Password must contain at least 12 characters'),
});
type FormValues = z.infer<typeof schema>;

export default function RegisterPage() {
  const setSession = useAuthStore((state) => state.setSession);
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const submit = async (values: FormValues) => {
    setServerError('');
    try {
      const auth = await authService.register(values.email, values.password);
      sessionStorage.setItem('kiec_refresh_token', auth.refreshToken);
      setSession(auth.user, auth.accessToken);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#f5f7fb] p-6">
      <form onSubmit={form.handleSubmit(submit)} className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Create your account</h1>
        <p className="mt-1 mb-6 text-sm text-slate-500">Student registration</p>
        {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{serverError}</div>}
        <label className="mb-4 block text-sm font-medium text-slate-700">
          Email
          <input type="email" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5" {...form.register('email')} />
          {form.formState.errors.email && <span className="mt-1 block text-xs text-red-600">{form.formState.errors.email.message}</span>}
        </label>
        <label className="mb-5 block text-sm font-medium text-slate-700">
          Password
          <input type="password" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5" {...form.register('password')} />
          {form.formState.errors.password && <span className="mt-1 block text-xs text-red-600">{form.formState.errors.password.message}</span>}
        </label>
        <button disabled={form.formState.isSubmitting} className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">Create account</button>
        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account? <Link className="font-medium text-blue-600" to="/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
