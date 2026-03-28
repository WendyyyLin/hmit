import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar, PanelLeftClose, PanelLeftOpen, Home, LogOut } from 'lucide-react';
import { AddEventModal, CalendarEvent } from './AddEventModal';

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const monthColors = [
  'bg-blue-500/5 hover:bg-blue-500/15',
  'bg-indigo-500/5 hover:bg-indigo-500/15',
  'bg-teal-500/5 hover:bg-teal-500/15',
  'bg-emerald-500/5 hover:bg-emerald-500/15',
  'bg-green-500/5 hover:bg-green-500/15',
  'bg-yellow-500/5 hover:bg-yellow-500/15',
  'bg-orange-500/5 hover:bg-orange-500/15',
  'bg-red-500/5 hover:bg-red-500/15',
  'bg-amber-500/5 hover:bg-amber-500/15',
  'bg-fuchsia-500/5 hover:bg-fuchsia-500/15',
  'bg-violet-500/5 hover:bg-violet-500/15',
  'bg-sky-500/5 hover:bg-sky-500/15',
];

const monthTextColors = [
  'text-blue-400', 'text-indigo-400', 'text-teal-400', 'text-emerald-400',
  'text-green-400', 'text-yellow-400', 'text-orange-400', 'text-red-400',
  'text-amber-400', 'text-fuchsia-400', 'text-violet-400', 'text-sky-400'
];

const monthHoverTextColors = [
  'hover:text-blue-400', 'hover:text-indigo-400', 'hover:text-teal-400', 'hover:text-emerald-400',
  'hover:text-green-400', 'hover:text-yellow-400', 'hover:text-orange-400', 'hover:text-red-400',
  'hover:text-amber-400', 'hover:text-fuchsia-400', 'hover:text-violet-400', 'hover:text-sky-400'
];

const groupHoverTextColors = [
  'group-hover:text-blue-400', 'group-hover:text-indigo-400', 'group-hover:text-teal-400', 'group-hover:text-emerald-400',
  'group-hover:text-green-400', 'group-hover:text-yellow-400', 'group-hover:text-orange-400', 'group-hover:text-red-400',
  'group-hover:text-amber-400', 'group-hover:text-fuchsia-400', 'group-hover:text-violet-400', 'group-hover:text-sky-400'
];

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

const isSameDay = (d1: Date | null, d2: Date) => {
  return d1?.getDate() === d2.getDate() && d1?.getMonth() === d2.getMonth() && d1?.getFullYear() === d2.getFullYear();
};

const viewVariants = {
  initial: (type: string) => {
    if (type === 'zoom-in') return { opacity: 0, scale: 0.8, filter: 'blur(4px)' };
    if (type === 'zoom-out') return { opacity: 0, scale: 1.1, filter: 'blur(4px)' };
    if (type === 'slide-up') return { opacity: 0, y: 100, filter: 'blur(4px)' };
    if (type === 'slide-down') return { opacity: 0, y: -100, filter: 'blur(4px)' };
    return { opacity: 0 };
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] }
  },
  exit: (type: string) => {
    const transition = { duration: 0.4, ease: [0.25, 1, 0.5, 1] };
    if (type === 'zoom-in') return { opacity: 0, scale: 1.1, filter: 'blur(4px)', transition };
    if (type === 'zoom-out') return { opacity: 0, scale: 0.8, filter: 'blur(4px)', transition };
    if (type === 'slide-up') return { opacity: 0, y: -100, filter: 'blur(4px)', transition };
    if (type === 'slide-down') return { opacity: 0, y: 100, filter: 'blur(4px)', transition };
    return { opacity: 0, transition };
  }
};

const MonthView = ({ date, selectedDate, onDayClick, onDayContextMenu }: { date: Date, selectedDate: Date | null, onDayClick: (d: Date) => void, onDayContextMenu: (d: Date, e: React.MouseEvent) => void }) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const days = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const prevMonthDays = getDaysInMonth(year, month - 1);
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  const remainingCells = 42 - firstDay - days;

  return (
    <div className="w-full h-full flex flex-col pt-6">
      <div className="grid grid-cols-7 mb-4 px-2">
        {daysOfWeek.map(d => (
          <div key={d} className="text-center text-xs font-medium text-neutral-500 uppercase tracking-wider">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 auto-rows-fr flex-1 border-t border-l border-neutral-800/50">
        {Array.from({ length: firstDay }).map((_, i) => {
          const dayNum = prevMonthDays - firstDay + i + 1;
          const cellDate = new Date(year, month - 1, dayNum);
          const isSelected = isSameDay(selectedDate, cellDate);
          return (
            <div 
              key={`prev-${i}`} 
              onClick={() => onDayClick(cellDate)}
              onContextMenu={(e) => onDayContextMenu(cellDate, e)}
              className={`border-b border-r border-neutral-800/50 p-2 flex flex-col cursor-pointer transition-colors relative
                ${isSelected ? 'bg-neutral-100 z-10' : 'bg-neutral-900/20 hover:bg-neutral-800/40'}
              `}
            >
              <span className={`text-xs self-start flex items-center justify-center w-6 h-6 ${isSelected ? 'text-neutral-900 font-bold' : 'text-neutral-600'}`}>
                {dayNum}
              </span>
            </div>
          );
        })}
        {Array.from({ length: days }).map((_, i) => {
          const cellDate = new Date(year, month, i + 1);
          const isToday = isCurrentMonth && today.getDate() === i + 1;
          const isSelected = isSameDay(selectedDate, cellDate);
          return (
            <div 
              key={i + 1} 
              onClick={() => onDayClick(cellDate)}
              onContextMenu={(e) => onDayContextMenu(cellDate, e)}
              className={`border-b border-r border-neutral-800/50 p-2 flex flex-col cursor-pointer transition-colors group relative
                ${isSelected ? 'bg-neutral-100 z-10' : monthColors[month]}
              `}
            >
              <span className={`text-xs self-start flex items-center justify-center transition-colors w-6 h-6 ${isToday ? 'bg-red-500 text-white rounded-full font-bold shadow-[0_0_10px_rgba(239,68,68,0.4)]' : isSelected ? 'text-neutral-900 font-bold' : `text-neutral-400 ${groupHoverTextColors[month]}`}`}>
                {i + 1}
              </span>
            </div>
          );
        })}
        {Array.from({ length: remainingCells }).map((_, i) => {
          const cellDate = new Date(year, month + 1, i + 1);
          const isSelected = isSameDay(selectedDate, cellDate);
          return (
            <div 
              key={`next-${i}`} 
              onClick={() => onDayClick(cellDate)}
              onContextMenu={(e) => onDayContextMenu(cellDate, e)}
              className={`border-b border-r border-neutral-800/50 p-2 flex flex-col cursor-pointer transition-colors relative
                ${isSelected ? 'bg-neutral-100 z-10' : 'bg-neutral-900/20 hover:bg-neutral-800/40'}
              `}
            >
              <span className={`text-xs self-start flex items-center justify-center w-6 h-6 ${isSelected ? 'text-neutral-900 font-bold' : 'text-neutral-600'}`}>
                {i + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const YearView = ({
  date,
  onMonthClick,
  onMonthMouseEnter,
  onMonthMouseLeave
}: {
  date: Date;
  onMonthClick: (m: number) => void;
  onMonthMouseEnter: (m: number) => void;
  onMonthMouseLeave: () => void;
}) => {
  const currentMonth = new Date().getMonth();
  const isCurrentYear = new Date().getFullYear() === date.getFullYear();

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 auto-rows-fr w-full h-full border-t border-l border-neutral-800/50">
      {months.map((m, i) => {
        const isCurrent = isCurrentYear && currentMonth === i;
        return (
          <div
            key={m}
            className={`border-b border-r border-neutral-800/50 flex items-center justify-center cursor-pointer transition-all duration-200 text-xl font-light tracking-wide
              ${isCurrent ? 'bg-neutral-100 text-neutral-950 shadow-[inset_0_0_20px_rgba(255,255,255,0.1)]' : `hover:bg-neutral-800/50 text-neutral-400 ${monthHoverTextColors[i]}`}`}
            onMouseEnter={() => onMonthMouseEnter(i)}
            onMouseLeave={onMonthMouseLeave}
            onClick={() => onMonthClick(i)}
          >
            {m}
          </div>
        );
      })}
    </div>
  );
};

export function CalendarPage({ onGoHome, onLogout }: { onGoHome: () => void; onLogout: () => void }) {
  const [view, setView] = useState<'month' | 'year'>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [animationType, setAnimationType] = useState<'zoom-in' | 'zoom-out' | 'slide-up' | 'slide-down'>('zoom-in');
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(200);
  const [isDragging, setIsDragging] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const hoveredMonthRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  const startResizing = React.useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    e.preventDefault();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      let newWidth = e.clientX;
      if (newWidth < 100) {
        setIsSidebarCollapsed(true);
        newWidth = 200;
      } else {
        setIsSidebarCollapsed(false);
        if (newWidth > 400) newWidth = 400;
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.body.style.userSelect = '';
    };

    if (isDragging) {
      document.body.style.userSelect = 'none';
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();

        if (isAnimatingRef.current) return;

        if (e.deltaY > 5 && view === 'month') {
          isAnimatingRef.current = true;
          setAnimationType('zoom-out');
          setView('year');
          setTimeout(() => { isAnimatingRef.current = false; }, 600);
        } else if (e.deltaY < -5 && view === 'year') {
          isAnimatingRef.current = true;
          setAnimationType('zoom-in');
          if (hoveredMonthRef.current !== null) {
            setCurrentDate(prev => new Date(prev.getFullYear(), hoveredMonthRef.current!, 1));
          }
          setView('month');
          setTimeout(() => { isAnimatingRef.current = false; }, 600);
        }
      } else {
        if (isAnimatingRef.current) return;

        if (e.deltaY > 20) {
          isAnimatingRef.current = true;
          setAnimationType('slide-up');
          setCurrentDate(prev => {
            if (view === 'month') return new Date(prev.getFullYear(), prev.getMonth() + 1, 1);
            return new Date(prev.getFullYear() + 1, prev.getMonth(), 1);
          });
          setTimeout(() => { isAnimatingRef.current = false; }, 400);
        } else if (e.deltaY < -20) {
          isAnimatingRef.current = true;
          setAnimationType('slide-down');
          setCurrentDate(prev => {
            if (view === 'month') return new Date(prev.getFullYear(), prev.getMonth() - 1, 1);
            return new Date(prev.getFullYear() - 1, prev.getMonth(), 1);
          });
          setTimeout(() => { isAnimatingRef.current = false; }, 400);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [view]);

  useEffect(() => {
    const handleClick = () => setContextMenu(prev => ({ ...prev, visible: false }));
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const handleDayContextMenu = (date: Date, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedDate(date);
    const x = Math.min(e.clientX, window.innerWidth - 200);
    const y = Math.min(e.clientY, window.innerHeight - 100);
    setContextMenu({ visible: true, x, y });
  };

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    if (date.getMonth() !== currentDate.getMonth() || date.getFullYear() !== currentDate.getFullYear()) {
      setAnimationType(date > currentDate ? 'slide-up' : 'slide-down');
      setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
    }
  };

  const next = () => {
    setAnimationType('slide-up');
    setCurrentDate(prev => {
      if (view === 'month') return new Date(prev.getFullYear(), prev.getMonth() + 1, 1);
      return new Date(prev.getFullYear() + 1, prev.getMonth(), 1);
    });
  };

  const prev = () => {
    setAnimationType('slide-down');
    setCurrentDate(prev => {
      if (view === 'month') return new Date(prev.getFullYear(), prev.getMonth() - 1, 1);
      return new Date(prev.getFullYear() - 1, prev.getMonth(), 1);
    });
  };

  const jumpToToday = () => {
    setAnimationType('zoom-in');
    const today = new Date();
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today);
    setView('month');
    setContextMenu(prev => ({ ...prev, visible: false }));
  };

  const handleSaveEvent = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: crypto.randomUUID(),
    };
    setEvents(prev => [...prev, newEvent]);
  };

  return (
    <div
      className="h-screen w-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-neutral-800 flex overflow-hidden"
      onContextMenu={handleContextMenu}
    >
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        className="fixed bottom-8 left-8 z-50 p-3 bg-neutral-900/90 backdrop-blur-md border border-neutral-800 rounded-full shadow-2xl text-neutral-400 hover:text-neutral-50 hover:bg-neutral-800 flex items-center justify-center transition-colors"
      >
        {isSidebarCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
      </button>

      {/* Sidebar */}
      <div 
        className="relative flex flex-col bg-neutral-950 z-20 shrink-0 overflow-hidden"
        style={{ 
          width: isSidebarCollapsed ? 0 : sidebarWidth,
          borderRightWidth: isSidebarCollapsed ? 0 : 1,
          borderColor: 'rgba(38, 38, 38, 0.5)',
          transition: isDragging ? 'none' : 'width 0.2s ease-in-out, border-width 0.2s ease-in-out'
        }}
      >
        {/* Sidebar Content */}
        <div className="flex-1 py-6 flex flex-col gap-2 px-3 overflow-hidden min-w-[200px]">
          <div 
            onClick={onGoHome}
            className="flex items-center gap-3 p-2.5 rounded-lg text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-50 cursor-pointer transition-colors justify-start"
          >
            <Home size={18} strokeWidth={1.5} className="shrink-0" />
            <span className="text-sm font-medium whitespace-nowrap">Home</span>
          </div>
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-neutral-800 text-neutral-50 cursor-pointer transition-colors shadow-[0_0_10px_rgba(255,255,255,0.05)] justify-start">
            <Calendar size={18} strokeWidth={1.5} className="shrink-0" />
            <span className="text-sm font-medium whitespace-nowrap">Calendar</span>
          </div>
        </div>
        <div className="px-3 pb-6">
          <div
            onClick={onLogout}
            className="flex items-center gap-3 p-2.5 rounded-lg text-neutral-500 hover:bg-neutral-800/50 hover:text-red-400 cursor-pointer transition-colors justify-start"
          >
            <LogOut size={18} strokeWidth={1.5} className="shrink-0" />
            <span className="text-sm font-medium whitespace-nowrap">Log Out</span>
          </div>
        </div>

        {/* Drag Handle */}
        {!isSidebarCollapsed && (
          <div 
            className="absolute top-0 right-[-4px] w-2 h-full cursor-col-resize z-30 group flex justify-center"
            onMouseDown={startResizing}
          >
            <div className="w-[2px] h-full bg-transparent group-hover:bg-neutral-600 group-active:bg-neutral-500 transition-colors" />
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 relative flex flex-col min-w-0">
        <div className="w-full h-full relative">
        <AnimatePresence custom={animationType}>
          {view === 'month' ? (
            <motion.div
              key={`month-${currentDate.getFullYear()}-${currentDate.getMonth()}`}
              custom={animationType}
              variants={viewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0"
            >
              <MonthView date={currentDate} selectedDate={selectedDate} onDayClick={handleDayClick} onDayContextMenu={handleDayContextMenu} />
            </motion.div>
          ) : (
            <motion.div
              key={`year-${currentDate.getFullYear()}`}
              custom={animationType}
              variants={viewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0"
            >
              <YearView
                date={currentDate}
                onMonthClick={(m) => {
                  setAnimationType('zoom-in');
                  setCurrentDate(prev => new Date(prev.getFullYear(), m, 1));
                  setView('month');
                }}
                onMonthMouseEnter={(m) => { hoveredMonthRef.current = m; }}
                onMonthMouseLeave={() => { hoveredMonthRef.current = null; }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="fixed bottom-8 right-8 flex items-center bg-neutral-900/90 backdrop-blur-md border border-neutral-800 rounded-full shadow-2xl p-1 z-50">
        <button onClick={prev} className="p-2 hover:bg-neutral-800 rounded-full text-neutral-400 hover:text-neutral-50 transition-colors">
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => {
            setAnimationType(view === 'month' ? 'zoom-out' : 'zoom-in');
            setView(view === 'month' ? 'year' : 'month');
          }}
          className={`px-4 py-2 font-medium text-sm hover:bg-neutral-800 rounded-full transition-colors min-w-[140px] text-center ${view === 'month' ? monthTextColors[currentDate.getMonth()] : 'text-neutral-50'}`}
        >
          {view === 'month' ? `${months[currentDate.getMonth()]} ${currentDate.getFullYear()}` : currentDate.getFullYear()}
        </button>
        <button onClick={next} className="p-2 hover:bg-neutral-800 rounded-full text-neutral-400 hover:text-neutral-50 transition-colors">
          <ChevronRight size={20} />
        </button>
      </div>
      </div>

      <motion.div
        animate={{ width: isInputFocused ? 'calc(100vw - 4rem)' : 400 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      >
        <input
          type="text"
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
          className="w-full bg-neutral-900/90 backdrop-blur-md border border-neutral-800 rounded-full shadow-2xl px-6 py-3 text-sm text-neutral-50 focus:outline-none focus:border-neutral-600 transition-colors"
        />
        <AnimatePresence>
          {!isInputFocused && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500 pointer-events-none"
            >
              What can I help you today?
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Context Menu */}
      <AnimatePresence>
        {contextMenu.visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="fixed z-[100] bg-neutral-900/95 backdrop-blur-md border border-neutral-800 rounded-xl shadow-2xl py-2 min-w-[200px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={jumpToToday}
              className="w-full px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-neutral-50 transition-colors text-left"
            >
              Jump to Today
            </button>
            <button
              onClick={() => {
                setContextMenu(prev => ({ ...prev, visible: false }));
                setShowAddEventModal(true);
              }}
              disabled={!selectedDate}
              className="w-full px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-neutral-50 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add New Event
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Event Modal */}
      {showAddEventModal && selectedDate && (
        <AddEventModal
          selectedDate={selectedDate}
          onClose={() => setShowAddEventModal(false)}
          onSave={handleSaveEvent}
        />
      )}

    </div>
  );
}
