'use client'

import React, { useState } from 'react'
import TasksWidget from './widgets/TasksWidget'
import ChatWidget from './widgets/ChatWidget'
import { ArrowLeftFromLine, ArrowRightFromLine, FolderUp } from 'lucide-react'
import { useAppSelector } from '@/lib/store/hooks'

/**
 * RightWidgets Component
 * Provides a structured layout for auxiliary profile data (Tasks, Chat).
 * Now reads activeProfile directly from Redux — zero props required.
 * Collapsible via a toggle button on the left edge.
 */
export default function RightWidgets() {
  const profile = useAppSelector((s) => s.dashboard.activeProfile);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="hidden xl:flex h-full relative">
      {/* Toggle Button — always visible, sits outside the collapsible content */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute hidden sm:flex top-1/5 -translate-y-1/3 -left-11 z-50 w-12 h-12 bg-[#DCDCD7] rounded-l flex items-center justify-center text-slate-500 hover:text-slate-800 transition-all cursor-pointer  border-slate-200"
        aria-label={isCollapsed ? 'Expand widgets' : 'Collapse widgets'}
      >
        <div className='bg-primary rounded p-1'>
          {isCollapsed ? <ArrowLeftFromLine size={28} /> : <ArrowRightFromLine size={28} />}
        </div>
      </button>

      {/* Collapsible Content */}
      <div
        className={`flex flex-col gap-4 h-full py-4 pr-4 overflow-hidden transition-all duration-300 ease-in-out ${isCollapsed ? 'w-0 opacity-0 pr-0' : 'w-[340px] opacity-100'
          }`}
      >
        {/* User Profile Chip */}
        <div className='flex justify-end'>
          <div
            className="bg-primary max-w-[250px] h-14 rounded-xl shadow-sm flex items-center justify-between p-2 pr-6 gap-3 shrink-0 cursor-pointer hover:bg-slate-50 transition-colors"
            role="button"
            tabIndex={0}
          >
            <img src={profile.avatar} alt="User" className="w-10 h-10 rounded-lg object-cover" loading="lazy" />
            <div className="hidden sm:block">
              <h4 className="text-sm font-bold text-slate-800 leading-tight">{profile.name}</h4>
              <p className="text-[10px] font-semibold text-slate-400">{profile.role}</p>
            </div>
            <svg className="w-4 h-4 text-slate-400 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </div>
        </div>
        <div className="flex justify-end mb-3 shrink-0">
          <button className="flex items-center gap-2 bg-primary px-4 py-2 rounded-lg shadow-sm text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share
          </button>
          <button className="w-[36px] h-[36px] ml-2 bg-primary rounded-lg flex items-center justify-center shadow-sm text-slate-800 hover:bg-slate-50 transition-colors">
            <FolderUp size={18} />
          </button>
        </div>

        <div className="flex-1 flex flex-col rounded overflow-y-auto no-scrollbar bg-[#DCDCD7]">
          <TasksWidget />
          <ChatWidget />
        </div>
      </div>
    </div>
  )
}
