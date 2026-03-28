import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus } from 'lucide-react';

export interface CalendarEvent {
  id: string;
  name: string;
  date: string;
  time: string | null;
  description: string;
  tags: string[];
}

const tagColorPalette = [
  { bg: 'bg-blue-500/20', text: 'text-blue-300', border: 'border-blue-500/30' },
  { bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/30' },
  { bg: 'bg-amber-500/20', text: 'text-amber-300', border: 'border-amber-500/30' },
  { bg: 'bg-rose-500/20', text: 'text-rose-300', border: 'border-rose-500/30' },
  { bg: 'bg-violet-500/20', text: 'text-violet-300', border: 'border-violet-500/30' },
  { bg: 'bg-teal-500/20', text: 'text-teal-300', border: 'border-teal-500/30' },
  { bg: 'bg-fuchsia-500/20', text: 'text-fuchsia-300', border: 'border-fuchsia-500/30' },
  { bg: 'bg-cyan-500/20', text: 'text-cyan-300', border: 'border-cyan-500/30' },
];

const getTagColor = (index: number) => tagColorPalette[index % tagColorPalette.length];

const formatDate = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export function AddEventModal({
  selectedDate,
  onClose,
  onSave,
}: {
  selectedDate: Date;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id'>) => void;
}) {
  const [name, setName] = useState('');
  const [date, setDate] = useState(formatDate(selectedDate));
  const [allDay, setAllDay] = useState(true);
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  const tagInputRef = useRef<HTMLInputElement>(null);

  const handleAddTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags(prev => [...prev, trimmed]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (tag: string) => {
    setTags(prev => prev.filter(t => t !== tag));
  };

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      date,
      time: allDay ? null : time || null,
      description: description.trim(),
      tags,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
          className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-800">
            <h2 className="text-xl font-mono font-bold text-neutral-50">Add New Event</h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-50 hover:bg-neutral-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form */}
          <div className="px-6 py-5 flex flex-col gap-5">
            {/* Event Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Event Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="What's happening?"
                className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700"
                autoFocus
              />
            </div>

            {/* Date & Time */}
            <div className="flex gap-4">
              <div className="flex flex-col gap-1.5 flex-1">
                <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors dark:[color-scheme:dark]"
                />
              </div>
              <div className="flex flex-col gap-1.5 w-36">
                <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  disabled={allDay}
                  className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed dark:[color-scheme:dark]"
                />
              </div>
            </div>

            {/* All-day toggle */}
            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div
                onClick={() => setAllDay(!allDay)}
                className={`w-10 h-[22px] rounded-full relative transition-colors duration-200 flex items-center ${
                  allDay ? 'bg-sky-500' : 'bg-neutral-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-md absolute transition-transform duration-200 top-[3px] ${
                    allDay ? 'left-[22px]' : 'left-[4px]'
                  }`}
                />
              </div>
              <span className="text-sm text-neutral-400 group-hover:text-neutral-300 transition-colors">All-day event</span>
            </label>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Add a description..."
                rows={3}
                className="bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-3 text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700 resize-none"
              />
            </div>

            {/* Tags */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Tags</label>
              <div className="flex flex-wrap gap-2 min-h-[22px]">
                {tags.map((tag, i) => {
                  const c = getTagColor(i);
                  return (
                    <span
                      key={tag}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${c.bg} ${c.text} ${c.border}`}
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:opacity-70 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <input
                  ref={tagInputRef}
                  type="text"
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="Type a tag and press Enter"
                  className="flex-1 bg-neutral-950/50 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-neutral-50 focus:outline-none focus:border-sky-500/50 transition-colors placeholder:text-neutral-700"
                />
                <button
                  onClick={handleAddTag}
                  disabled={!tagInput.trim()}
                  className="px-3 py-2.5 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-neutral-300 hover:text-neutral-50 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-800 bg-neutral-950/30">
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-sm text-neutral-400 hover:text-neutral-50 hover:bg-neutral-800 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!name.trim()}
              className="px-5 py-2.5 text-sm bg-sky-500 text-neutral-950 font-medium rounded-lg hover:bg-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              Add Event
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
