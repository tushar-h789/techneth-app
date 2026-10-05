'use client'

import React, { useState } from 'react'
import { signup } from '@/app/actions/auth'
import Link from 'next/link'

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    const formData = new FormData(e.currentTarget)
    const result = await signup(formData)

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    } else if (result?.success) {
      setSuccess(result.success)
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-800 mb-8 text-center tracking-tight">Create high-impact account</h2>

      {success ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-crm-green text-slate-800 rounded-lg flex items-center justify-center mx-auto mb-6 shadow-sm border border-[#E6EBE1]">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <p className="text-slate-800 font-bold mb-2 tracking-tight text-lg">Check your email</p>
          <p className="text-slate-500 font-medium mb-8 p-4 bg-slate-50 rounded-[1rem] text-sm leading-relaxed">{success}</p>
          <Link href="/login" className="px-6 py-3 bg-slate-800 text-white font-bold rounded-lg shadow-md  transition-colors">
            Back to login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="name@company.com"
              className="w-full px-5 py-4 rounded-[1.2rem] border border-slate-200 focus:border-slate-800 focus:ring-2 focus:ring-slate-800/10 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-800"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-5 py-4 rounded-[1.2rem] border border-slate-200 focus:border-slate-800 focus:ring-2 focus:ring-slate-800/10 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-800"
            />
          </div>

          <p className="text-[11px] text-slate-400 text-center px-4 font-medium pt-2 pb-2">
            By signing up, you agree to our Terms of Service and Privacy Policy. Analytics data will be stored securely.
          </p>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 font-bold text-sm rounded-[1rem] animate-in fade-in zoom-in-95 duration-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-800  text-white font-bold py-4 rounded-[1.2rem] shadow-md shadow-slate-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-2"
          >
            {loading ? 'Creating account...' : 'Get Started'}
          </button>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-500 font-medium text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-slate-800 font-bold hover:underline decoration-crm-yellow decoration-4 underline-offset-2">
                Sign In
              </Link>
            </p>
          </div>
        </form>
      )}
    </div>
  )
}
