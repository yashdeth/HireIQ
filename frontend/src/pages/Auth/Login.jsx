import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../redux/slices/authSlice';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);
  const { register, handleSubmit, formState: { errors }, setError } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const result = await dispatch(login(data)).unwrap();
      toast.success('Welcome back!');
      navigate(`/${result.user.role.toLowerCase()}`);
    } catch (err) {
      if (typeof err === 'string') {
        toast.error(err);
      } else if (err?.message) {
        toast.error(err.message);
      } else {
        toast.error('Login failed. Please try again.');
      }
      // If backend sends field-specific errors
      if (err?.errors) {
        Object.keys(err.errors).forEach(field => {
          setError(field, { message: err.errors[field] });
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-elevated p-8">
          <div className="text-center">
            <h1 className="text-2xl font-display font-bold text-primary-500 dark:text-primary-400">HireIQ</h1>
            <h2 className="mt-4 text-2xl font-semibold">Welcome back</h2>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Sign in to your account</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" type="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" {...register('email')} />
              {errors.email && <p className="error-text">{errors.email.message}</p>}
            </div>
            <div>
              <label className="label" htmlFor="password">Password</label>
              <div className="relative">
                <input id="password" type={showPassword ? 'text' : 'password'} className={`input ${errors.password ? 'input-error' : ''}`} placeholder="••••••••" {...register('password')} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="error-text">{errors.password.message}</p>}
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-neutral-300 dark:border-neutral-600 text-primary-500 focus:ring-primary-500" />
                <span className="text-neutral-600 dark:text-neutral-400">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-primary-500 hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" className="w-full btn-primary py-2.5 rounded-lg font-medium flex items-center justify-center gap-2" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'} {!loading && <ArrowRight size={18} />}
            </button>
          </form>
          <p className="mt-4 text-center text-sm text-neutral-600 dark:text-neutral-400">
            Don't have an account? <Link to="/register" className="text-primary-500 hover:underline font-medium">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}