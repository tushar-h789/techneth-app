'use client'

import React from 'react';
import { Search, ChevronDown, Menu, LayoutGrid } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { setDrawerOpen, setRightDrawerOpen } from '@/lib/store/dashboardSlice';

/**
 * ProfileHeader Component
 * Now reads profile from Redux and dispatches setDrawerOpen directly.
 * Zero props required.
 */
export default function ProfileHeader() {
  const profile = useAppSelector((s) => s.dashboard.activeProfile);
  const dispatch = useAppDispatch();

  return (
    <div className="flex justify-between items-center gap-4 mb-4">
      {/* Mobile Burger Menu Button */}
      <button
        onClick={() => dispatch(setDrawerOpen(true))}
        className="lg:hidden w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-sm text-slate-800 transition-colors shrink-0 outline-none  cursor-pointer"
        aria-label="Open navigation menu"
      >
        <Menu size={24} />
      </button>

      {/* Search Bar */}
      <div className="flex-1 bg-primary relative h-14 rounded-2xl shadow-sm flex items-center px-6 gap-4">

        <button
          className="w-12 h-12 absolute left-1 bg-primary rounded-2xl flex items-center justify-center shadow-sm text-slate-400 hover:text-slate-800 transition-colors shrink-0 hidden sm:flex outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="Filter options"
        >
          <Search size={20} className="text-slate-400" />
        </button>
        <input
          type="text"
          placeholder="Search by Contact, Account, Deal..."
          className="flex-1 lg:ml-10 bg-transparent border-none outline-none text-sm font-medium text-slate-800 placeholder:text-slate-400"
        />
        <button
          className="w-12 h-12 absolute right-1 bg-primary rounded-2xl flex items-center justify-center shadow-sm text-slate-400 hover:text-slate-800 transition-colors shrink-0 hidden sm:flex outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="Filter options"
        >
          <ChevronDown size={20} className="ml-1" />
        </button>
      </div>

      {/* Mobile Right Widgets Button */}
      <button
        onClick={() => dispatch(setRightDrawerOpen(true))}
        className="xl:hidden w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-sm text-slate-800 transition-colors shrink-0 outline-none cursor-pointer"
        aria-label="Open widgets menu"
      >
        <LayoutGrid size={24} />
      </button>
    </div>
  );
}
