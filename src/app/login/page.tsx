'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { EyeIcon, EyeSlashIcon, UserIcon, EnvelopeIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, loginWithInvite, isAuthenticated, isLoading } = useAuth();
  
  const [isInviteMode, setIsInviteMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    businessName: '',
    businessDescription: '',
    inviteCode: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const invite = searchParams.get('invite');
    if (invite === 'true') {
      setIsInviteMode(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      if (isInviteMode) {
        const success = await loginWithInvite(formData.inviteCode, {
          name: formData.name,
          email: formData.email,
          businessName: formData.businessName,
          businessDescription: formData.businessDescription,
        });
        
        if (!success) {
          setError('Invalid invite code. Please check and try again.');
        }
      } else {
        const success = await login(formData.email, formData.password);
        if (!success) {
          setError('Invalid credentials. Please check and try again.');
        }
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold text-neutral-900">Square</span>
          </div>
        </div>
        
        <h2 className="mt-6 text-center text-3xl font-bold text-neutral-900">
          {isInviteMode ? 'Join as a Seller' : 'Sign in to your account'}
        </h2>
        
        <p className="mt-2 text-center text-sm text-neutral-600">
          {isInviteMode ? (
            <>
              Have an invite code? Enter your details below to get started as a seller.
            </>
          ) : (
            <>
              Don&apos;t have an account?{' '}
              <button
                onClick={() => setIsInviteMode(true)}
                className="font-medium text-primary-600 hover:text-primary-500"
              >
                Join as a seller
              </button>
            </>
          )}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {isInviteMode && (
              <div>
                <label htmlFor="inviteCode" className="block text-sm font-medium text-neutral-700">
                  Invite Code
                </label>
                <div className="mt-1 relative">
                  <input
                    id="inviteCode"
                    name="inviteCode"
                    type="text"
                    required
                    value={formData.inviteCode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10"
                    placeholder="Enter your invite code"
                  />
                  <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                </div>
                <p className="mt-1 text-xs text-neutral-500">
                  Demo codes: TECH2023, FASHION2023, HOME2023, DEMO2024, BETA2024
                </p>
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-700">
                {isInviteMode ? 'Full Name' : 'Name'}
              </label>
              <div className="mt-1 relative">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="input pl-10"
                  placeholder={isInviteMode ? "Your full name" : "Your name"}
                />
                <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
                Email Address
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input pl-10"
                  placeholder="your@email.com"
                />
                <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
              </div>
            </div>

            {isInviteMode && (
              <>
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium text-neutral-700">
                    Business Name
                  </label>
                  <div className="mt-1 relative">
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10"
                      placeholder="Your business name"
                    />
                    <BuildingOfficeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                  </div>
                </div>

                <div>
                  <label htmlFor="businessDescription" className="block text-sm font-medium text-neutral-700">
                    Business Description
                  </label>
                  <div className="mt-1">
                    <textarea
                      id="businessDescription"
                      name="businessDescription"
                      rows={3}
                      value={formData.businessDescription}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Describe your business..."
                    />
                  </div>
                </div>
              </>
            )}

            {!isInviteMode && (
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-neutral-700">
                  Password
                </label>
                <div className="mt-1 relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 pr-10"
                    placeholder="Your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {isInviteMode ? 'Creating Account...' : 'Signing In...'}
                  </div>
                ) : (
                  isInviteMode ? 'Create Seller Account' : 'Sign In'
                )}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-neutral-500">
                  {isInviteMode ? 'Already have an account?' : 'Want to become a seller?'}
                </span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsInviteMode(!isInviteMode)}
                className="font-medium text-primary-600 hover:text-primary-500"
              >
                {isInviteMode ? 'Sign in to existing account' : 'Join as a seller with invite code'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    }>
      <LoginPageContent />
    </Suspense>
  );
}
