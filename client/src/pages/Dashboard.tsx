import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Button } from '@/components/ui/button';
import { BookOpen, BarChart3, Clock, ArrowRight, Calendar } from 'lucide-react';

interface User {
  name: string;
  email: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      setLocation('/');
      return;
    }
    setUser(JSON.parse(userData));
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setLocation('/');
  };

  if (!user) return null;

  const statCards = [
    {
      label: "Today's Classes",
      value: '4',
      icon: '📅',
      bg: '#C17B5A',
      lightBg: '#C17B5A18',
    },
    {
      label: 'Attendance',
      value: '87%',
      icon: '📊',
      bg: '#4A9B7F',
      lightBg: '#4A9B7F18',
    },
    {
      label: 'Study Time',
      value: '2h 30m',
      icon: '⏱️',
      bg: '#D4A843',
      lightBg: '#D4A84318',
    },
  ];

  const quickActions = [
    {
      label: 'Manage Timetable',
      sub: 'View and edit schedules',
      emoji: '📅',
      href: '/timetable',
      color: '#C17B5A',
    },
    {
      label: 'Track Attendance',
      sub: 'Mark and monitor',
      emoji: '📊',
      href: '/attendance',
      color: '#4A9B7F',
    },
    {
      label: 'Start Focus Timer',
      sub: 'Study break timer',
      emoji: '⏱️',
      href: '/timer',
      color: '#D4A843',
    },
  ];

  return (
    <DashboardLayout currentPage="dashboard" onLogout={handleLogout}>
      {/* Page Header */}
      <div className="mb-8 animate-slideUp">
        <div className="flex items-center gap-3 mb-2">
          <span style={{ fontSize: '2rem' }}>👋</span>
          <h1
            style={{
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
              color: 'var(--foreground)',
              lineHeight: 1,
            }}
          >
            Welcome, {user.name}!
          </h1>
        </div>
        <p style={{ color: 'var(--primary)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          Here's your study dashboard overview
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="rounded-2xl p-6 transition-all duration-200"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '4px 4px 0px var(--foreground)',
              animationDelay: `${i * 0.1}s`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translate(-2px, -2px)';
              e.currentTarget.style.boxShadow = '6px 6px 0px var(--foreground)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = '';
              e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)';
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                  {stat.label}
                </p>
                <h3
                  style={{
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 900,
                    fontSize: '2.2rem',
                    color: stat.bg,
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </h3>
              </div>
              <div
                className="w-14 h-14 flex items-center justify-center rounded-2xl text-2xl"
                style={{
                  background: stat.lightBg,
                  border: `2px solid ${stat.bg}`,
                }}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2
          style={{
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 900,
            fontSize: '1.3rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--foreground)',
            marginBottom: '16px',
          }}
        >
          Quick Actions
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {quickActions.map((action, i) => (
            <button
              key={i}
              onClick={() => setLocation(action.href)}
              className="text-left rounded-2xl p-5 transition-all duration-200 flex items-center justify-between"
              style={{
                background: 'var(--card)',
                border: '2px solid var(--foreground)',
                boxShadow: '4px 4px 0px var(--foreground)',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = '6px 6px 0px var(--foreground)';
                e.currentTarget.style.background = `${action.color}10`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)';
                e.currentTarget.style.background = 'var(--card)';
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl"
                  style={{
                    background: `${action.color}18`,
                    border: `2px solid ${action.color}`,
                  }}
                >
                  {action.emoji}
                </div>
                <div>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: 'var(--foreground)', fontSize: '0.95rem' }}>
                    {action.label}
                  </p>
                  <p style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem', fontFamily: 'Nunito Sans, sans-serif' }}>
                    {action.sub}
                  </p>
                </div>
              </div>
              <ArrowRight size={18} style={{ color: action.color }} />
            </button>
          ))}
        </div>
      </div>

      {/* Today's Schedule */}
      <div>
        <h2
          style={{
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 900,
            fontSize: '1.3rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--foreground)',
            marginBottom: '16px',
          }}
        >
          Today's Schedule
        </h2>

        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'var(--card)',
            border: '2px solid var(--foreground)',
            boxShadow: '4px 4px 0px var(--foreground)',
          }}
        >
          {/* Table header */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: '120px 1fr 1fr 1fr auto',
              background: '#F5EDE3',
              borderBottom: '2px solid var(--foreground)',
            }}
          >
            {['TIME', 'SUBJECT', 'ROOM', 'FACULTY', ''].map((h, i) => (
              <div
                key={i}
                style={{
                  padding: '12px 16px',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--foreground)',
                  borderRight: i < 4 ? '1px solid var(--border)' : 'none',
                }}
              >
                {h}
              </div>
            ))}
          </div>

          {/* Table rows */}
          {[
            { time: '09:00 AM', subject: 'Mathematics', room: 'Room 101', faculty: 'Dr. Smith' },
            { time: '11:00 AM', subject: 'Physics', room: 'Lab 2', faculty: 'Prof. Johnson' },
            { time: '01:00 PM', subject: 'Chemistry', room: 'Room 205', faculty: 'Dr. Williams' },
            { time: '03:00 PM', subject: 'English', room: 'Room 301', faculty: 'Ms. Brown' },
          ].map((item, index) => (
            <div
              key={index}
              className="grid transition-colors"
              style={{
                gridTemplateColumns: '120px 1fr 1fr 1fr auto',
                borderBottom: index < 3 ? '1px solid var(--border)' : 'none',
                background: index % 2 === 0 ? 'var(--card)' : 'var(--secondary)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#C17B5A12'; }}
              onMouseLeave={e => { e.currentTarget.style.background = index % 2 === 0 ? 'var(--card)' : 'var(--secondary)'; }}
            >
              <div
                style={{
                  padding: '14px 16px',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  color: 'var(--primary)',
                  borderRight: '1px solid var(--border)',
                }}
              >
                {item.time}
              </div>
              <div
                style={{
                  padding: '14px 16px',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 700,
                  color: 'var(--foreground)',
                  borderRight: '1px solid var(--border)',
                }}
              >
                {item.subject}
              </div>
              <div style={{ padding: '14px 16px', color: 'var(--muted-foreground)', fontSize: '0.9rem', borderRight: '1px solid var(--border)' }}>
                {item.room}
              </div>
              <div style={{ padding: '14px 16px', color: 'var(--muted-foreground)', fontSize: '0.9rem', borderRight: '1px solid var(--border)' }}>
                {item.faculty}
              </div>
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center' }}>
                <button
                  className="px-3 py-1 rounded-lg text-sm transition-all duration-200"
                  style={{
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    background: '#C17B5A15',
                    border: '1.5px solid var(--primary)',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#C17B5A'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#C17B5A15'; e.currentTarget.style.color = 'var(--primary)'; }}
                >
                  Mark ✓
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
