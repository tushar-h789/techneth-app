'use client'

import React, { useState, useEffect, useRef } from 'react';
import { Plus, Check, ArrowUpRight, X } from 'lucide-react';
import { useAppSelector } from '@/lib/store/hooks';
import { Task } from '@/types';

/**
 * TasksWidget Component
 * Seeds initial tasks from Redux, then manages all mutations via local state.
 * Supports: toggle completion, add new task, delete task.
 */
export default function TasksWidget() {
  const reduxTasks = useAppSelector((s) => s.dashboard.activeProfile.tasks);
  const selectedId = useAppSelector((s) => s.dashboard.selectedId);

  // Local mutable copy — reseeds when the active profile changes
  const [tasks, setTasks] = useState<Task[]>(reduxTasks);
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Reseed local tasks when a different contact is selected
  useEffect(() => {
    setTasks(reduxTasks);
    setIsAdding(false);
    setNewTaskText('');
  }, [selectedId, reduxTasks]);

  // Auto-focus the input when the add form opens
  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdding]);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const addTask = () => {
    const text = newTaskText.trim();
    if (!text) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

    const newTask: Task = {
      id: `local-${Date.now()}`,
      text,
      time: timeStr,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setNewTaskText('');
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') addTask();
    if (e.key === 'Escape') { setIsAdding(false); setNewTaskText(''); }
  };

  return (
    <section className="bg-primary rounded-lg m-1 p-6 shadow-sm border border-slate-100 flex flex-col h-[50%] relative">
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <span className="text-slate-800 font-bold">{tasks.length}</span>
          <h3 className="font-semibold text-slate-800 tracking-wide text-lg">Noted</h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsAdding(!isAdding)}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${isAdding
              ? 'bg-slate-800 border-slate-800 text-white rotate-45'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            aria-label={isAdding ? 'Cancel adding task' : 'Add new task'}
          >
            <Plus size={16} className="transition-transform" />
          </button>
          <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer">
            <ArrowUpRight size={16} className="text-slate-600" />
          </button>
        </div>
      </header>

      {/* Add Task Input */}
      {isAdding && (
        <div className="flex items-center gap-2 mb-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <input
            ref={inputRef}
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className="flex-1 bg-[#f8f9f6] rounded-xl px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-crm-yellow/50 transition-all"
          />
          <button
            onClick={addTask}
            disabled={!newTaskText.trim()}
            className="px-4 py-3 bg-crm-yellow rounded-xl text-sm font-bold text-slate-800 shadow-sm hover:brightness-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Add
          </button>
        </div>
      )}

      <ul className="flex-1 overflow-y-auto no-scrollbar space-y-1 pr-1 list-none m-0 p-0">
        <p className="text-sm font-semibold text-slate-800 leading-snug mb-2">Relevant tasks for this contact:</p>
        {tasks.length === 0 && (
          <p className="text-sm text-slate-400 italic py-4 text-center">No tasks yet. Click + to add one.</p>
        )}
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex gap-3 group py-2 px-1 rounded-xl hover:bg-slate-50/80 transition-colors"
          >
            {/* Toggle Checkbox */}
            <button
              onClick={() => toggleTask(task.id)}
              className="pt-0.5 shrink-0 cursor-pointer"
              aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
            >
              <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all shadow-sm
                ${task.completed ? 'bg-crm-yellow text-slate-800 scale-100' : 'bg-slate-100 text-transparent hover:bg-slate-200'}
              `}>
                <Check size={12} strokeWidth={3} />
              </div>
            </button>

            {/* Task Text */}
            <div className="flex-1 min-w-0">
              <p className={`text-sm leading-snug transition-all ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800 font-medium'
                }`}>
                {task.text}
              </p>
            </div>

            {/* Time + Delete */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-slate-300 font-medium whitespace-nowrap">
                {task.time}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="w-5 h-5 rounded-lg flex items-center justify-center text-transparent group-hover:text-slate-400 hover:!text-red-500 hover:!bg-red-50 transition-all cursor-pointer"
                aria-label="Delete task"
              >
                <X size={12} strokeWidth={3} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-1 bg-slate-200 rounded-lg" />
    </section>
  );
}
