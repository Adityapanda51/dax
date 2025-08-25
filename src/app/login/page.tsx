'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useFormValidation } from '@/hooks/useFormValidation';
import { validators } from '@/lib/validation';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const validationRules = {
    username: validators.username,
    password: (value: string) => validators.password(value),
  };

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
  } = useFormValidation({
    initialValues: {
      username: '',
      password: '',
    },
    validationRules,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    if (!validateAll()) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.ok) {
        login(data.user, data.token);
        router.push('/dashboard');
      } else {
        setServerError(data.error || 'Login failed');
      }
    } catch (error) {
      setServerError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#c9dbd8] px-4">
      <div className="bg-white shadow-lg w-full max-w-4xl">
        {/* Header */}
        <div className="bg-[#006d63] text-center py-6">
          <h1 className="text-white text-3xl font-bold">Login</h1>
          <p className="text-white mt-2">Sign in to continue</p>
        </div>

        {/* Form */}
        <div className="p-8 max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                USERNAME
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                value={values.username}
                onChange={(e) => handleChange('username', e.target.value)}
                onBlur={() => handleBlur('username')}
                className="w-full border-b border-gray-400 focus:border-[#006d63] outline-none py-2 text-gray-700"
                required
              />
              {errors.username && touched.username && (
                <p className="text-red-500 text-xs mt-1">{errors.username}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                NEW PASSWORD
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={values.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  onBlur={() => handleBlur('password')}
                  className="w-full border-b border-gray-400 focus:border-[#006d63] outline-none py-2 text-gray-700 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-2 text-gray-500 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && touched.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {serverError && (
              <div className="text-sm text-red-600 text-center bg-red-50 p-3 rounded-lg">
                {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#006d63] text-white py-2 rounded hover:bg-[#005b52] transition"
            >
              {isLoading ? 'Signing in...' : 'LOGIN'}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-700">
              Don’t have Account?{' '}
              <Link href="/signup" className="text-[#006d63] font-semibold">
                SignUp
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
