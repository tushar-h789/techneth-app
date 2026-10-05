'use client'

import React from 'react'
import { logout } from '@/app/actions/auth'
import {
  Users,
  Phone,
  Mail,
  LogOut,
  ChevronLeft,
  Target,
  CalendarClock,
  CircleDollarSign,
  Mars,
  LucideIcon,
  ChartArea,
  Bot
} from 'lucide-react'

// --- Types ---

interface NavItem {
  icon: LucideIcon;
  id: string;
  active?: boolean;
  className?: string;
}

interface NavButtonProps {
  icon: LucideIcon;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

// --- Sub-components ---

const NavButton: React.FC<NavButtonProps> = ({ icon: Icon, active, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`p-3 rounded-xl transition-colors shadow-sm ${active
      ? 'bg-slate-800 text-white shadow-md shadow-slate-400/30'
      : 'bg-[#F5F5F0] text-slate-400 hover:text-slate-800'
      } ${className}`}
  >
    <Icon size={20} strokeWidth={2.5} />
  </button>
)

// --- Main Component ---

export default function IconNav() {
  const mainNavItems: NavItem[] = [
    { icon: ChevronLeft, id: 'back', className: 'mt-3 shadow-none' },
    { icon: CalendarClock, id: 'calendar' },
    { icon: Target, id: 'target' },
    { icon: CircleDollarSign, id: 'finance' },
    { icon: Users, id: 'users', active: true },
    { icon: ChartArea, id: 'inventory' },
    { icon: Bot, id: 'settings' },
  ]

  const contactItems = [
    { icon: Phone, color: 'bg-slate-800', id: 'phone' },
    { icon: Mail, color: 'bg-crm-yellow', id: 'mail' }
  ]

  return (
    <div className="hidden lg:flex w-20 flex-col items-center py-6 bg-[#E6EBE1] h-full relative">
      {/* Top Brand Icon */}
      <Mars size={40} strokeWidth={2.5} className='mb-4' />

      {/* Main Navigation */}
      <div className="flex flex-col gap-6 items-center flex-1">
        {mainNavItems.map((item) => (
          <NavButton
            key={item.id}
            icon={item.icon}
            active={item.active}
            className={item.className}
          />
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-4 items-center">
        {contactItems.map((item) => (
          <div
            key={item.id}
            className="p-3 bg-[#F5F5F0] rounded-xl text-slate-400 hover:bg-slate-50 transition-colors shadow-sm relative cursor-pointer"
          >
            <item.icon size={20} strokeWidth={2.5} />
            <span className={`absolute top-1 right-1 w-2 h-2 border-2 border-white rounded-lg ${item.color}`} />
          </div>
        ))}

        <button
          className="p-3 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
          onClick={() => logout()}
        >
          <LogOut size={20} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}