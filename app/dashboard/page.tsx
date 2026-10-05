'use client'

import React from 'react'
import IconNav from '@/components/dashboard/IconNav'
import ContactsList from '@/components/dashboard/ContactsList'
import MainProfile from '@/components/dashboard/MainProfile'
import RightWidgets from '@/components/dashboard/RightWidgets'
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks'
import { selectProfile, setDrawerOpen, setRightDrawerOpen } from '@/lib/store/dashboardSlice'

/**
 * DashboardPage Component
 * Pure layout shell — all state lives in Redux. Zero prop drilling.
 */
export default function DashboardPage() {
  const { selectedId, isDrawerOpen, isRightDrawerOpen } = useAppSelector((s) => s.dashboard);
  const dispatch = useAppDispatch();

  return (
    <div className="flex w-full h-full animate-in fade-in duration-500 relative">
      {/* 1. Left Sidebar Navigation (Hidden on mobile) */}
      <IconNav />

      {/* 2. Contacts List View (Hidden on mobile) */}
      <ContactsList />

      {/* 3. Main Profile & Analytics */}
      <MainProfile />

      {/* 4. Right Side Widgets (Tasks / Chat) */}
      <RightWidgets />

      {/* Mobile Left Drawer Overlay - Persistent with CSS transitions */}
      <div 
        className={`fixed inset-0 z-50 flex lg:hidden transition-all duration-300 ease-in-out ${
          isDrawerOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`fixed inset-0 bg-slate-800/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
            isDrawerOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => dispatch(setDrawerOpen(false))}
          aria-hidden="true"
        />

        {/* Drawer Content */}
        <div 
          className={`relative flex w-[85%] max-w-sm h-full bg-primary shadow-2xl transition-transform duration-300 ease-in-out transform ${
            isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Force children to display flex ignoring their internal 'hidden' classes */}
          <div className="flex h-full w-full [&>div]:!flex [&>aside]:!flex overflow-hidden">
            <IconNav />
            <ContactsList
              onSelectOverride={(id) => {
                dispatch(selectProfile(id));
                dispatch(setDrawerOpen(false));
              }}
            />
          </div>

          {/* Close Button */}
          <button
            className={`absolute top-6 -right-14 w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg text-slate-800 hover:bg-slate-50 transition-all duration-300 z-50 border border-slate-200 cursor-pointer ${
              isDrawerOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            onClick={() => dispatch(setDrawerOpen(false))}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      </div>

      {/* Mobile Right Drawer Overlay - Persistent with CSS transitions */}
      <div 
        className={`fixed inset-0 z-50 flex justify-end xl:hidden transition-all duration-300 ease-in-out ${
          isRightDrawerOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`fixed inset-0 bg-slate-800/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
            isRightDrawerOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => dispatch(setRightDrawerOpen(false))}
          aria-hidden="true"
        />

        {/* Drawer Content */}
        <div 
          className={`relative flex w-[85%] max-w-sm h-full bg-primary shadow-2xl transition-transform duration-300 ease-in-out transform ${
            isRightDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Close Button (on the left for right drawer) */}
          <button
            className={`absolute top-6 -left-14 w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg text-slate-800 hover:bg-slate-50 transition-all duration-300 z-50 border border-slate-200 cursor-pointer ${
              isRightDrawerOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            onClick={() => dispatch(setRightDrawerOpen(false))}
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          {/* Right Widgets Content */}
          <div className="flex h-full w-full [&>div]:!flex overflow-hidden p-2">
            <RightWidgets />
          </div>
        </div>
      </div>
    </div>
  )
}
