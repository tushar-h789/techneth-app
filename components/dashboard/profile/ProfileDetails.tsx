'use client'

import React from 'react';
import { Phone, MessageSquare, Mail, Briefcase, ChevronRight } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';

/**
 * ProfileDetails Component
 * Now reads activeProfile directly from Redux — zero props required.
 */
export default function ProfileDetails() {
  const profile = useAppSelector((s) => s.dashboard.activeProfile);

  const details = [
    { icon: <Phone size={14} />, label: "Phone number", value: profile.phone },
    { icon: <Mail size={14} />, label: "Email", value: profile.email },
    { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 21s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 7.2c0 7.3-8 11.8-8 11.8z" /><circle cx="12" cy="9" r="3" /></svg>, label: "Location", value: profile.location },
    { icon: <Briefcase size={14} />, label: "Specialty", value: profile.specialty }
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6 mb-8 items-center bg-[#E6EBE1]">
      {/* Avatar Area */}
      <div className="relative group shrink-0">
        <div className="w-56 h-56 rounded-full mt-2 overflow-hidden border-[8px] border-[#E6EBE1] shadow-sm bg-slate-200">
          <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover object-top scale-110" loading="lazy" />
        </div>
        {/* Floating Action Buttons */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary/60 backdrop-blur-md  p-1 rounded-lg shadow-sm flex items-center gap-6 border border-white/40">
          <button className="text-slate-800 bg-primary p-2 rounded-lg hover:scale-110 transition-transform focus:outline-none" aria-label="Call"><Phone size={18} strokeWidth={2.5} fill="currentColor" /></button>
          <button className="text-slate-800 bg-primary p-2 rounded-lg hover:scale-110 transition-transform relative focus:outline-none" aria-label="Message">
            <MessageSquare size={18} strokeWidth={2.5} fill="currentColor" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-slate-800 rounded-lg border border-white"></span>
          </button>
          <button className="text-slate-800 bg-primary p-2 rounded-lg hover:scale-110 transition-transform focus:outline-none" aria-label="Email"><Mail size={18} strokeWidth={2.5} fill="currentColor" /></button>
          <button className="text-slate-800 bg-primary p-2 rounded-lg hover:scale-110 transition-transform focus:outline-none" aria-label="Work"><Briefcase size={18} strokeWidth={2.5} fill="currentColor" /></button>
        </div>
      </div>

      {/* Details Area */}
      <div className="flex-1 pt-4 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
          {details.map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-2 transition-colors cursor-default">
              <div className="w-8 h-8 rounded-xl border border-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                <p className="text-sm font-bold text-slate-800 truncate">{item.value || '-'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
