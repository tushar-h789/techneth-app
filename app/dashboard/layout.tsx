import React from 'react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="h-screen w-full flex bg-[#E6EBE1] p-4 font-sans overflow-hidden">
      {children}
    </div>
  )
}
