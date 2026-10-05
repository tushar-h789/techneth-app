'use client'

import React, { useCallback, useMemo } from 'react'
import data from '@/data/demo-data.json'
import { ChevronUp } from 'lucide-react'
import { Contact } from '@/types'
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks'
import { selectProfile } from '@/lib/store/dashboardSlice'

interface ContactsListProps {
  /** Optional override for the selection handler (used by the mobile drawer to auto-close). */
  onSelectOverride?: (id: string) => void;
}

// --- Sub-components ---

interface ContactItemProps {
  contact: Contact;
  isSelected: boolean;
  onClick: () => void;
}

/**
 * Memoized individual contact item to prevent unnecessary re-renders.
 * Implements keyboard accessibility for interactive list elements.
 */
const ContactItem = React.memo(({ contact, isSelected, onClick }: ContactItemProps) => {
  return (
    <li
      onClick={onClick}
      role="button"
      aria-selected={isSelected}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
      className={`flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-300 ${isSelected ? 'bg-primary/60 shadow-sm' : 'hover:bg-primary/40'
        }`}
    >
      {/* Avatar Container */}
      <div className={`w-12 h-12 rounded-[18px] overflow-hidden shrink-0 flex items-center justify-center transition-colors ${isSelected ? 'bg-crm-yellow' : 'bg-slate-200'
        }`}>
        <img
          src={contact.avatar}
          alt={`${contact.name}'s profile`}
          className="w-full h-full object-cover object-top rounded-[16px] p-1.5"
          loading="lazy"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-slate-800 truncate">{contact.name}</h4>
      </div>
      <span className="text-xs text-slate-500 font-medium whitespace-nowrap">{contact.role}</span>
    </li>
  );
});

ContactItem.displayName = 'ContactItem';

interface ContactSectionProps {
  title: string;
  contacts: Contact[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/**
 * Reusable section layout for grouped contacts.
 */
const ContactSection = ({ title, contacts, selectedId, onSelect }: ContactSectionProps) => {
  const [isOpen, setIsOpen] = React.useState(true);

  if (!contacts || contacts.length === 0) return null;

  return (
    <section>
      {/* Section Header */}
      <header className="flex justify-between items-center mb-4 px-2">
        <span
          className="bg-primary text-xs font-bold w-6 h-6 rounded-md flex items-center justify-center shadow-sm text-slate-800"
          aria-label={`${contacts.length} ${title} contacts`}
        >
          {contacts.length}
        </span>
        <h2 className="flex-1 ml-4 text-sm font-semibold text-slate-800">{title}</h2>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm text-slate-600 hover:bg-slate-100 transition-all cursor-pointer group"
          aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${title} section`}
        >
          <ChevronUp
            size={16}
            className={`transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`}
          />
        </button>
      </header>

      {/* Section List with Transition */}
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0 px-2'}`}>
        <ul className="space-y-1 list-none m-0 p-0 mb-6">
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              isSelected={selectedId === contact.id}
              onClick={() => onSelect(contact.id)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

// --- Main Component ---

/**
 * ContactsList Component
 * Displays a categorized sidebar list of contacts.
 * Built with semantic HTML, accessibility (a11y), and React optimization best practices.
 * 
 * Now reads selectedId from Redux and dispatches selectProfile on click.
 */
export default function ContactsList({ onSelectOverride }: ContactsListProps) {
  const selectedId = useAppSelector((s) => s.dashboard.selectedId);
  const dispatch = useAppDispatch();

  // Use the override handler (for mobile drawer auto-close) or dispatch directly
  const handleSelect = useCallback((id: string) => {
    if (onSelectOverride) {
      onSelectOverride(id);
    } else {
      dispatch(selectProfile(id));
    }
  }, [onSelectOverride, dispatch]);

  // Aggregate contact sections to allow for dynamic rendering
  const sections = useMemo(() => [
    { id: 'new', title: 'New contact', data: data.contacts.new },
    { id: 'favorites', title: 'Favorites contact', data: data.contacts.favorites }
  ], []);

  return (
    <aside className="hidden md:flex w-80 lg:w-[340px] flex-col h-full bg-[#E6EBE1] pl-0 pr-4 py-6 shrink-0">

      {/* Header */}
      <header className="flex items-center gap-4 mt-18 mb-6 ml-2">
        <h1 className="text-3xl font-medium tracking-tight text-slate-800">All Contacts</h1>
      </header>



      {/* Contacts List Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar pr-2 space-y-8 bg-primary rounded-xl p-2">
        {sections.map((section) => (
          <ContactSection
            key={section.id}
            title={section.title}
            contacts={section.data}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        ))}
      </div>

    </aside>
  )
}
