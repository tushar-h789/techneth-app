'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react'
import { logout } from '@/app/actions/auth'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: FileText, label: 'Online Tests', href: '/dashboard/tests' },
  { icon: Users, label: 'Candidates', href: '/dashboard/candidates' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(true)

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="lg:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-[#6633FF] text-white rounded-lg shadow-lg flex items-center justify-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 bg-primary border-r border-slate-100 transition-all duration-300
        ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 lg:w-20'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="h-20 flex items-center px-6 mb-4">
            <div className="w-10 h-10 bg-[#6633FF] rounded-xl flex items-center justify-center shadow-md shadow-indigo-100 shrink-0">
              <span className="text-white font-bold text-xl text-center">T</span>
            </div>
            {isOpen && <span className="ml-3 font-bold text-xl text-[#1E293B]">TechNeth</span>}
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-4 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center px-4 py-3 rounded-xl transition-all group
                    ${isActive
                      ? 'bg-[#6633FF]/5 text-[#6633FF]'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-[#1E293B]'}
                  `}
                >
                  <item.icon size={20} className={isActive ? 'text-[#6633FF]' : 'text-slate-400 group-hover:text-[#1E293B]'} />
                  {isOpen && <span className="ml-3 font-medium">{item.label}</span>}
                  {isOpen && isActive && <ChevronRight size={14} className="ml-auto" />}
                </Link>
              )
            })}
          </nav>

          {/* Logout Area */}
          <div className="p-4 border-t border-slate-50">
            <button
              onClick={() => logout()}
              className="w-full flex items-center px-4 py-3 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all group"
            >
              <LogOut size={20} className="text-slate-400 group-hover:text-red-600" />
              {isOpen && <span className="ml-3 font-medium">Log out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Spacer/Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/10 lg:hidden z-30 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
