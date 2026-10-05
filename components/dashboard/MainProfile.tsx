'use client'

import React from 'react'
import { Search, Filter, Calendar, CloudUpload, Database } from 'lucide-react'
import { Undo2, Redo2, RefreshCcw } from 'lucide-react'
import { useAppSelector } from '@/lib/store/hooks'

// Import sub-components
import ProfileHeader from './profile/ProfileHeader'
import ProfileDetails from './profile/ProfileDetails'
import ProfileAnalytics from './profile/ProfileAnalytics'

/**
 * MainProfile Component
 * Acts as the structural container for all profile-related widgets.
 * Now reads activeProfile directly from Redux — zero props required.
 */
export default function MainProfile() {
  const profile = useAppSelector((s) => s.dashboard.activeProfile);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#E6EBE1] py-4 pr-0 lg:pr-4 overflow-y-auto no-scrollbar">

      <ProfileHeader />

      <div className="flex-1 overflow-y-auto no-scrollbar pb-8 lg:pb-0 relative">
        {/* Action Bar */}
        <nav className="flex items-center gap-3 px-5" aria-label="Contact actions">
          {[
            { icon: Undo2, label: 'Undo', cls: '' },
            { icon: Redo2, label: 'Redo', cls: '' },
            { icon: RefreshCcw, label: 'Refresh list', cls: '' }
          ].map((btn, i) => {
            const Icon = btn.icon;
            return (
              <button
                key={i}
                className="h-10 px-4 bg-primary rounded-xl shadow-sm hover:bg-slate-50 transition-colors flex items-center justify-center cursor-pointer text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-300"
                aria-label={btn.label}
                title={btn.label}
              >
                <Icon size={16} className={btn.cls} />
              </button>
            )
          })}
        </nav>
        <ProfileDetails />

        <ProfileAnalytics />

        {/* Bottom Search & Action Bar */}
        <nav className="flex justify-between gap-4" aria-label="Quick actions">
          <div className='flex items-center gap-2'>
            <div className="bg-primary/80 backdrop-blur-sm rounded-2xl  flex items-center w-[400px] px-8 gap-4  h-16">
              <Search size={20} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-transparent border-none outline-none text-sm font-bold text-slate-800"
                aria-label="Global search"
              />

            </div>
            <button
              className="p-5 bg-primary rounded-2xl text-slate-400 hover:text-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
              aria-label="Grid layout"
            >
              <Filter size={20} />
            </button>
          </div>

          <div className="flex gap-2">
            {[
              { icon: Calendar, label: "Box integration" },
              { icon: Database, label: "Layers", svg: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg> },
              { icon: CloudUpload, label: "Share profile" }
            ].map((btn, i) => (
              <button
                key={i}
                className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center  text-slate-400 hover:text-slate-800 transition-colors  focus:outline-none focus:ring-2 focus:ring-slate-300"
                aria-label={btn.label}
                title={btn.label}
              >
                {btn.icon ? <btn.icon size={20} /> : btn.svg}
              </button>
            ))}
          </div>
        </nav>

      </div>
    </div>
  )
}
