import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Class {
  id: string;
  day: string;
  subject: string;
  time: string;
  room: string;
  faculty?: string;
  type: 'personal' | 'college';
}

const colorMap = {
  Monday: '#C17B5A',
  Tuesday: '#4A9B7F',
  Wednesday: '#D4A843',
  Thursday: '#E8836A',
  Friday: '#8BBAB3',
  Saturday: '#B8916A',
};

export default function TimetablePage() {
  const [, setLocation] = useLocation();
  const [classes, setClasses] = useState<Class[]>([
    { id: '2', day: 'Monday', subject: 'Physics', time: '11:00 AM - 12:30 PM', room: 'Lab 2', faculty: 'Prof. Johnson', type: 'college' },
    { id: '3', day: 'Tuesday', subject: 'Chemistry', time: '02:00 PM - 03:30 PM', room: 'Room 205', type: 'personal' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    day: 'Monday',
    subject: '',
    time: '',
    room: '',
    faculty: '',
    type: 'personal' as 'personal' | 'college',
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      setLocation('/');
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setLocation('/');
  };

  const handleAddClass = () => {
    if (!formData.subject || !formData.time) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newClass: Class = {
      id: Date.now().toString(),
      ...formData,
    };

    setClasses([...classes, newClass]);
    toast.success('Class added successfully!');
    setFormData({
      day: 'Monday',
      subject: '',
      time: '',
      room: '',
      faculty: '',
      type: 'personal',
    });
    setShowForm(false);
  };

  const handleDeleteClass = (id: string) => {
    setClasses(classes.filter(c => c.id !== id));
    toast.success('Class removed');
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const personalClasses = classes.filter(c => c.type === 'personal');
  const collegeClasses = classes.filter(c => c.type === 'college');

  const labelStyle = {
    display: 'block',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: 700,
    fontSize: '0.75rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
    color: 'var(--foreground)',
    marginBottom: '6px',
  };

  return (
    <DashboardLayout currentPage="timetable" onLogout={handleLogout}>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between animate-slideUp">
        <div>
          <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', textTransform: 'uppercase', color: 'var(--foreground)', lineHeight: 1 }}>
            Timetable
          </h1>
          <p style={{ color: 'var(--primary)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
            Manage your schedules
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="button-primary h-11 px-5 text-sm flex items-center gap-2"
        >
          <Plus size={18} /> Add Class
        </button>
      </div>

      {/* Add Class Form */}
      {showForm && (
        <div
          className="rounded-2xl p-6 mb-8 animate-slideDown"
          style={{
            background: 'var(--card)',
            border: '2px solid var(--foreground)',
            boxShadow: '6px 6px 0px var(--foreground)',
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span style={{ fontSize: '1.5rem' }}>📝</span>
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
              Add New Class
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div>
              <label style={labelStyle}>Day</label>
              <select
                value={formData.day}
                onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                className="input-base"
              >
                {days.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={labelStyle}>Subject Name *</label>
              <input
                type="text"
                placeholder="e.g., Mathematics"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label style={labelStyle}>Time *</label>
              <input
                type="text"
                placeholder="e.g., 09:00 AM - 10:30 AM"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="input-base"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-5">
            <div>
              <label style={labelStyle}>Room</label>
              <input
                type="text"
                placeholder="e.g., Room 101"
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label style={labelStyle}>Faculty Name</label>
              <input
                type="text"
                placeholder="e.g., Dr. Smith"
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label style={labelStyle}>Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as 'personal' | 'college' })}
                className="input-base"
              >
                <option value="personal">Personal</option>
                <option value="college">College</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={handleAddClass} className="button-primary h-10 px-6 text-sm">
              Add Class
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="h-10 px-6 text-sm rounded-xl transition-all duration-200"
              style={{
                border: '2px solid var(--foreground)',
                boxShadow: '3px 3px 0px var(--foreground)',
                background: 'var(--secondary)',
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--foreground)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translate(-1px,-1px)'; e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)'; }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Timetable Grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* College Timetable */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 rounded" style={{ background: '#C17B5A', border: '2px solid var(--foreground)' }} />
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
              College Classes
            </h2>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '4px 4px 0px var(--foreground)',
            }}
          >
            {collegeClasses.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📋</div>
                <p style={{ color: 'var(--muted-foreground)', fontFamily: 'Nunito, sans-serif', fontWeight: 600 }}>No college classes added yet</p>
              </div>
            ) : (
              collegeClasses.map((cls, idx) => (
                <div
                  key={cls.id}
                  className="transition-colors"
                  style={{
                    padding: '16px',
                    borderBottom: idx < collegeClasses.length - 1 ? '1px solid var(--border)' : 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#C17B5A0D'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = ''; }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 flex items-center justify-center rounded-xl text-lg flex-shrink-0" style={{ background: '#C17B5A18', border: '2px solid #C17B5A' }}>
                        📚
                      </div>
                      <div>
                        <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: 'var(--foreground)', marginBottom: '2px' }}>{cls.subject}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>{cls.day}</p>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '4px' }}>
                          <span>⏰ {cls.time}</span>
                          {cls.room && <span> · 📍 {cls.room}</span>}
                          {cls.faculty && <span> · 👨‍🏫 {cls.faculty}</span>}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteClass(cls.id)}
                      className="p-2 rounded-lg transition-all duration-200"
                      style={{ color: 'var(--destructive)' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,90,69,0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Personal Timetable */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 rounded" style={{ background: '#4A9B7F', border: '2px solid var(--foreground)' }} />
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
              Personal Classes
            </h2>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '4px 4px 0px var(--foreground)',
            }}
          >
            {personalClasses.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📓</div>
                <p style={{ color: 'var(--muted-foreground)', fontFamily: 'Nunito, sans-serif', fontWeight: 600 }}>No personal classes added yet</p>
              </div>
            ) : (
              personalClasses.map((cls, idx) => (
                <div
                  key={cls.id}
                  className="transition-colors"
                  style={{
                    padding: '16px',
                    borderBottom: idx < personalClasses.length - 1 ? '1px solid var(--border)' : 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#4A9B7F0D'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = ''; }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 flex items-center justify-center rounded-xl text-lg flex-shrink-0" style={{ background: '#4A9B7F18', border: '2px solid #4A9B7F' }}>
                        📖
                      </div>
                      <div>
                        <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: 'var(--foreground)', marginBottom: '2px' }}>{cls.subject}</p>
                        <p style={{ fontSize: '0.8rem', color: '#4A9B7F', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>{cls.day}</p>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '4px' }}>
                          <span>⏰ {cls.time}</span>
                          {cls.room && <span> · 📍 {cls.room}</span>}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteClass(cls.id)}
                      className="p-2 rounded-lg transition-all duration-200"
                      style={{ color: 'var(--destructive)' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,90,69,0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Weekly Overview — Schedule Table */}
      <div>
        <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)', marginBottom: '16px' }}>
          Weekly Overview
        </h2>

        <div
          className="rounded-2xl overflow-auto"
          style={{
            background: 'var(--card)',
            border: '2px solid var(--foreground)',
            boxShadow: '4px 4px 0px var(--foreground)',
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              background: '#F5EDE3',
              borderBottom: '2px solid var(--foreground)',
              minWidth: '600px',
            }}
          >
            {days.map((day, i) => (
              <div
                key={day}
                style={{
                  padding: '12px 8px',
                  textAlign: 'center',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--foreground)',
                  borderRight: i < 5 ? '1px solid var(--foreground)' : 'none',
                }}
              >
                {day.slice(0, 3)}
              </div>
            ))}
          </div>

          {/* Body */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              minWidth: '600px',
              minHeight: '120px',
            }}
          >
            {days.map((day, i) => {
              const dayClasses = classes.filter(c => c.day === day);
              const color = colorMap[day as keyof typeof colorMap] || '#C17B5A';
              return (
                <div
                  key={day}
                  style={{
                    padding: '12px 8px',
                    borderRight: i < 5 ? '1px solid var(--border)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  {dayClasses.length === 0 ? (
                    <div style={{ height: '30px' }} />
                  ) : (
                    dayClasses.map(cls => (
                      <div
                        key={cls.id}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '8px',
                          background: cls.type === 'college' ? '#C17B5A18' : '#4A9B7F18',
                          border: `1.5px solid ${cls.type === 'college' ? '#C17B5A' : '#4A9B7F'}`,
                          fontFamily: 'Nunito, sans-serif',
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          textAlign: 'center',
                          color: cls.type === 'college' ? '#C17B5A' : '#4A9B7F',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {cls.subject}
                      </div>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
