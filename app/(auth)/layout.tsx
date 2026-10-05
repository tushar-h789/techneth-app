import React from 'react'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#E6EBE1] flex flex-col justify-center items-center p-6 font-sans">
      <div className="w-full max-w-lg bg-primary rounded-[2.5rem] shadow-sm p-10 border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-crm-yellow rounded-[1.5rem] flex items-center justify-center mb-6 shadow-sm border border-[#E6EBE1]">
            <div className="w-6 h-6 bg-slate-800 rounded-lg" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">TechNeth CRM</h1>
          <p className="text-slate-500 text-sm mt-2 font-medium">Welcome to the Dashboard portal</p>
        </div>
        {children}
      </div>
    </div>
  )
}
