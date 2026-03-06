import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X, Calendar, BookOpen, BarChart3, Clock, Settings, LogOut, Moon, Sun, Sparkles } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface SidebarProps {
  currentPage: string;
  onLogout: () => void;
}

export function Sidebar({ currentPage, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Calendar, href: '/dashboard', color: '#C17B5A' },
    // { id: 'timetable', label: 'Timetable', icon: BookOpen, href: '/timetable', color: '#4A9B7F' },
    { id: 'ai-timetable', label: 'AI Planner', icon: Sparkles, href: '/ai-timetable', color: '#8B5CF6' },
    { id: 'attendance', label: 'Attendance', icon: BarChart3, href: '/attendance', color: '#D4A843' },
    { id: 'timer', label: 'Focus Timer', icon: Clock, href: '/timer', color: '#E8836A' },
    { id: 'settings', label: 'Settings', icon: Settings, href: '/settings', color: '#8BBAB3' },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-xl transition-all duration-200"
        style={{
          background: 'var(--primary)',
          border: '2px solid var(--foreground)',
          boxShadow: '3px 3px 0px var(--foreground)',
          color: 'white'
        }}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 flex flex-col transition-transform duration-300 z-40 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        style={{
          background: 'var(--sidebar)',
          borderRight: '3px solid var(--border)',
        }}
      >
        {/* Logo Section */}
        <div className="p-6" style={{ borderBottom: '2px solid var(--sidebar-border)' }}>
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div
                className="w-12 h-12 flex items-center justify-center rounded-2xl transition-transform group-hover:rotate-6"
                style={{
                  background: 'var(--primary)',
                  border: '2px solid var(--foreground)',
                  boxShadow: '3px 3px 0px var(--foreground)',
                }}
              >
                <Calendar style={{ color: 'white' }} size={24} />
              </div>
              <div>
                <h1
                  className="font-black text-xl"
                  style={{
                    fontFamily: 'Nunito, sans-serif',
                    color: 'var(--foreground)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    lineHeight: 1,
                  }}
                >
                  StudyHub
                </h1>
                <p style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 700, fontFamily: 'Nunito, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Manage & Learn
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <Link key={item.id} href={item.href}>
                <div
                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer"
                  style={{
                    background: isActive ? item.color : 'transparent',
                    border: isActive ? `2px solid var(--foreground)` : '2px solid transparent',
                    boxShadow: isActive ? `3px 3px 0px var(--foreground)` : 'none',
                    color: isActive ? 'white' : 'var(--sidebar-foreground)',
                    transform: isActive ? 'translate(-1px, -1px)' : '',
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 700,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'var(--sidebar-accent)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                  onClick={() => setIsOpen(false)}
                >
                  <div
                    className="w-8 h-8 flex items-center justify-center rounded-lg"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.25)' : `${item.color}20`,
                    }}
                  >
                    <Icon size={18} style={{ color: isActive ? 'white' : item.color }} />
                  </div>
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 space-y-2" style={{ borderTop: '2px solid var(--sidebar-border)' }}>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200"
            style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: 'var(--muted-foreground)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--sidebar-accent)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <div
              className="w-8 h-8 flex items-center justify-center rounded-lg"
              style={{ background: 'var(--secondary)' }}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </div>
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>

          {/* Logout Button */}
          <button
            onClick={() => {
              onLogout();
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200"
            style={{
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 700,
              color: 'var(--destructive)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(212,90,69,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <div
              className="w-8 h-8 flex items-center justify-center rounded-lg"
              style={{ background: 'rgba(212,90,69,0.1)' }}
            >
              <LogOut size={18} />
            </div>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Spacer */}
      <div className="hidden md:block w-64" />
    </>
  );
}
