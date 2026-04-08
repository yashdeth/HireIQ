import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { register } from '../../redux/slices/authSlice';

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, 'Password must contain uppercase, lowercase, digit, and special character'),
  confirmPassword: z.string(),
  role: z.enum(['CANDIDATE', 'RECRUITER']),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register: registerField, handleSubmit, formState: { errors }, setError } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: 'CANDIDATE' },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const result = await dispatch(register(data)).unwrap();
      // If registration returns tokens, we consider it successful (even if email verification pending)
      toast.success('Registration successful! Please verify your email.');
      navigate('/login');
    } catch (err) {
      // Display backend error
      if (typeof err === 'string') {
        toast.error(err);
      } else if (err?.message) {
        toast.error(err.message);
      } else {
        toast.error('Registration failed. Please try again.');
      }
      // If backend sends field-specific errors, set them
      if (err?.errors) {
        Object.keys(err.errors).forEach(field => {
          setError(field, { message: err.errors[field] });
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-elevated p-8">
          <div className="text-center">
            <h1 className="text-2xl font-display font-bold text-primary-500 dark:text-primary-400">HireIQ</h1>
            <h2 className="mt-4 text-2xl font-semibold">Create your account</h2>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Start your journey to a better career</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label" htmlFor="firstName">First Name</label>
                <input id="firstName" className={`input ${errors.firstName ? 'input-error' : ''}`} {...registerField('firstName')} />
                {errors.firstName && <p className="error-text">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="label" htmlFor="lastName">Last Name</label>
                <input id="lastName" className={`input ${errors.lastName ? 'input-error' : ''}`} {...registerField('lastName')} />
                {errors.lastName && <p className="error-text">{errors.lastName.message}</p>}
              </div>
            </div>
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" type="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" {...registerField('email')} />
              {errors.email && <p className="error-text">{errors.email.message}</p>}
            </div>
            <div>
              <label className="label" htmlFor="role">I am a</label>
              <select id="role" className="input" {...registerField('role')}>
                <option value="CANDIDATE">Candidate</option>
                <option value="RECRUITER">Recruiter</option>
              </select>
              {errors.role && <p className="error-text">{errors.role.message}</p>}
            </div>
            <div>
              <label className="label" htmlFor="password">Password</label>
              <input id="password" type="password" className={`input ${errors.password ? 'input-error' : ''}`} placeholder="••••••••" {...registerField('password')} />
              {errors.password && <p className="error-text">{errors.password.message}</p>}
            </div>
            <div>
              <label className="label" htmlFor="confirmPassword">Confirm Password</label>
              <input id="confirmPassword" type="password" className={`input ${errors.confirmPassword ? 'input-error' : ''}`} placeholder="••••••••" {...registerField('confirmPassword')} />
              {errors.confirmPassword && <p className="error-text">{errors.confirmPassword.message}</p>}
            </div>
            <button type="submit" className="w-full btn-primary py-2.5 rounded-lg font-medium" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <p className="mt-4 text-center text-sm text-neutral-600 dark:text-neutral-400">
            Already have an account? <Link to="/login" className="text-primary-500 hover:underline font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}