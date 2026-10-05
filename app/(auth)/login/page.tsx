'use client'

import React, { useState } from 'react'
import { login } from '@/app/actions/auth'
import Link from 'next/link'

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const result = await login(formData)

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-800 mb-8 text-center tracking-tight">Login to your account</h2>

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

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-[1rem] animate-in fade-in zoom-in-95 duration-200">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-800  text-white font-bold py-4 rounded-[1.2rem] shadow-md shadow-slate-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-2"
        >
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-8 pt-8 border-t border-slate-100 text-center">
        <p className="text-slate-500 font-medium text-sm">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-slate-800 font-bold hover:underline decoration-crm-yellow decoration-4 underline-offset-2">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}
