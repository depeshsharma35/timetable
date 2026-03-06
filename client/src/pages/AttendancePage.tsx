import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Plus, Trash2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface AttendanceRecord {
  id: string;
  subject: string;
  total: number;
  present: number;
}

export default function AttendancePage() {
  const [, setLocation] = useLocation();
  const [records, setRecords] = useState<AttendanceRecord[]>([
    { id: '1', subject: 'Mathematics', total: 20, present: 18 },
    { id: '2', subject: 'Physics', total: 18, present: 15 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    total: '',
    present: '',
  });

  const [showWarning, setShowWarning] = useState(false);
  const [warningSubject, setWarningSubject] = useState('');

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

  const calculatePercentage = (present: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((present / total) * 100);
  };

  const handleAddRecord = () => {
    if (!formData.subject || !formData.total || !formData.present) {
      toast.error('Please fill in all fields');
      return;
    }

    const total = parseInt(formData.total);
    const present = parseInt(formData.present);

    if (present > total) {
      toast.error('Present classes cannot exceed total classes');
      return;
    }

    const percentage = calculatePercentage(present, total);
    const newRecord: AttendanceRecord = {
      id: Date.now().toString(),
      subject: formData.subject,
      total,
      present,
    };

    setRecords([...records, newRecord]);

    if (percentage < 75) {
      setWarningSubject(formData.subject);
      setShowWarning(true);
    }

    toast.success('Attendance record added!');
    setFormData({ subject: '', total: '', present: '' });
    setShowForm(false);
  };

  const handleMarkAttendance = (id: string) => {
    setRecords(records.map(record => {
      if (record.id === id) {
        const newPresent = record.present + 1;
        const percentage = calculatePercentage(newPresent, record.total);

        if (percentage < 75) {
          setWarningSubject(record.subject);
          setShowWarning(true);
        }

        return { ...record, present: newPresent };
      }
      return record;
    }));
    toast.success('✅ Attendance marked!');
  };

  const handleMarkAbsent = (id: string) => {
    setRecords(records.map(record => {
      if (record.id === id) {
        const newTotal = record.total + 1;
        const percentage = calculatePercentage(record.present, newTotal);
        if (percentage < 75) {
          setWarningSubject(record.subject);
          setShowWarning(true);
        }
        return { ...record, total: newTotal };
      }
      return record;
    }));
    toast.error('❌ Marked as absent — class added to total');
  };

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
    toast.success('Record deleted');
  };

  const totalClasses = records.reduce((sum, r) => sum + r.total, 0);
  const totalPresent = records.reduce((sum, r) => sum + r.present, 0);
  const overallPercentage = calculatePercentage(totalPresent, totalClasses);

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
    <DashboardLayout currentPage="attendance" onLogout={handleLogout}>
      {/* Low Attendance Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ background: 'rgba(44,24,16,0.6)', backdropFilter: 'blur(4px)' }}>
          <div
            className="max-w-md w-full rounded-3xl p-8 animate-slideUp"
            style={{
              background: 'var(--card)',
              border: '3px solid var(--foreground)',
              boxShadow: '8px 8px 0px var(--foreground)',
            }}
          >
            <div className="text-center mb-6">
              <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>⚠️</div>
              <h2
                style={{
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 900,
                  fontSize: '1.5rem',
                  textTransform: 'uppercase',
                  color: 'var(--foreground)',
                  marginBottom: '12px',
                }}
              >
                Attendance Alert!
              </h2>
              <p style={{ color: 'var(--muted-foreground)', lineHeight: 1.7, fontFamily: 'Nunito Sans, sans-serif' }}>
                ⚠️ Your attendance in{' '}
                <span style={{ fontWeight: 800, color: 'var(--foreground)' }}>{warningSubject}</span>{' '}
                is low. Don't bunk classes. Attend lectures regularly to maintain good academic standing.
              </p>
            </div>
            <button
              onClick={() => setShowWarning(false)}
              className="button-primary w-full h-12 text-base flex items-center justify-center"
            >
              I Understand 👍
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-8 flex items-center justify-between animate-slideUp">
        <div>
          <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', textTransform: 'uppercase', color: 'var(--foreground)', lineHeight: 1 }}>
            Attendance
          </h1>
          <p style={{ color: 'var(--success)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
            Monitor your class attendance
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="button-primary h-11 px-5 text-sm flex items-center gap-2"
        >
          <Plus size={18} /> Add Subject
        </button>
      </div>

      {/* Overall Stats — Table style */}
      <div
        className="rounded-2xl overflow-hidden mb-8"
        style={{
          border: '2px solid var(--foreground)',
          boxShadow: '4px 4px 0px var(--foreground)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            background: '#F5EDE3',
            borderBottom: '2px solid var(--foreground)',
          }}
        >
          {['Total Classes', 'Classes Attended', 'Overall Attendance'].map((h, i) => (
            <div
              key={i}
              style={{
                padding: '12px 20px',
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 800,
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--foreground)',
                borderRight: i < 2 ? '1px solid var(--foreground)' : 'none',
              }}
            >
              {h}
            </div>
          ))}
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            background: 'var(--card)',
          }}
        >
          <div style={{ padding: '20px', borderRight: '1px solid var(--border)' }}>
            <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '2.5rem', color: '#C17B5A' }}>
              {totalClasses}
            </span>
          </div>
          <div style={{ padding: '20px', borderRight: '1px solid var(--border)' }}>
            <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '2.5rem', color: '#4A9B7F' }}>
              {totalPresent}
            </span>
          </div>
          <div style={{ padding: '20px' }}>
            <span style={{
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 900,
              fontSize: '2.5rem',
              color: overallPercentage < 75 ? 'var(--warning)' : 'var(--success)',
            }}>
              {overallPercentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Add Record Form */}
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
            <span style={{ fontSize: '1.5rem' }}>📊</span>
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
              Add Attendance Record
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mb-5">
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
              <label style={labelStyle}>Total Classes *</label>
              <input
                type="number"
                placeholder="e.g., 20"
                value={formData.total}
                onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label style={labelStyle}>Classes Attended *</label>
              <input
                type="number"
                placeholder="e.g., 18"
                value={formData.present}
                onChange={(e) => setFormData({ ...formData, present: e.target.value })}
                className="input-base"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={handleAddRecord} className="button-primary h-10 px-6 text-sm">
              Add Record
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

      {/* Attendance Records */}
      <div>
        <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)', marginBottom: '16px' }}>
          Subject-wise Attendance
        </h2>

        <div className="space-y-4">
          {records.map(record => {
            const percentage = calculatePercentage(record.present, record.total);
            const isLow = percentage < 75;

            return (
              <div
                key={record.id}
                className="rounded-2xl overflow-hidden transition-all duration-200"
                style={{
                  background: 'var(--card)',
                  border: `2px solid ${isLow ? 'var(--warning)' : 'var(--foreground)'}`,
                  boxShadow: `4px 4px 0px ${isLow ? 'var(--warning)' : 'var(--foreground)'}`,
                }}
              >
                {/* Subject Header Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    background: isLow ? '#D4A84310' : '#F5EDE3',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 flex items-center justify-center rounded-xl text-lg"
                      style={{ background: isLow ? '#D4A84320' : '#4A9B7F20', border: `2px solid ${isLow ? 'var(--warning)' : 'var(--success)'}` }}
                    >
                      {isLow ? '⚠️' : '✅'}
                    </div>
                    <div>
                      <h3 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1rem', color: 'var(--foreground)' }}>
                        {record.subject}
                      </h3>
                      <p style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', fontFamily: 'Nunito Sans, sans-serif' }}>
                        {record.present} / {record.total} classes attended
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      style={{
                        fontFamily: 'Nunito, sans-serif',
                        fontWeight: 900,
                        fontSize: '1.5rem',
                        color: isLow ? 'var(--warning)' : 'var(--success)',
                      }}
                    >
                      {percentage}%
                    </span>
                    <button
                      onClick={() => handleDeleteRecord(record.id)}
                      className="p-2 rounded-lg transition-all duration-200"
                      style={{ color: 'var(--destructive)' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,90,69,0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div style={{ padding: '16px 20px' }}>
                  <div
                    style={{
                      height: '12px',
                      background: 'var(--secondary)',
                      borderRadius: '999px',
                      overflow: 'hidden',
                      border: '1.5px solid var(--border)',
                      marginBottom: '12px',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${percentage}%`,
                        background: isLow ? 'var(--warning)' : 'var(--success)',
                        borderRadius: '999px',
                        transition: 'width 0.5s ease',
                      }}
                    />
                  </div>

                  {isLow && (
                    <p style={{ color: 'var(--warning)', fontSize: '0.8rem', fontFamily: 'Nunito, sans-serif', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                      <AlertCircle size={14} /> Attendance below 75% threshold
                    </p>
                  )}

                  <div className="flex gap-3">
                    {/* Mark Attended */}
                    <button
                      onClick={() => handleMarkAttendance(record.id)}
                      className="flex-1 h-10 text-sm flex items-center justify-center gap-2 rounded-xl transition-all duration-200"
                      style={{
                        background: 'var(--success)',
                        border: '2px solid var(--foreground)',
                        boxShadow: '3px 3px 0px var(--foreground)',
                        fontFamily: 'Nunito, sans-serif',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: '#fff',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translate(-1px,-1px)'; e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)'; }}
                    >
                      ✓ Mark Attended
                    </button>

                    {/* Not Marked / Mark Absent */}
                    <button
                      onClick={() => handleMarkAbsent(record.id)}
                      className="flex-1 h-10 text-sm flex items-center justify-center gap-2 rounded-xl transition-all duration-200"
                      style={{
                        background: 'var(--destructive)',
                        border: '2px solid var(--foreground)',
                        boxShadow: '3px 3px 0px var(--foreground)',
                        fontFamily: 'Nunito, sans-serif',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: '#fff',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translate(-1px,-1px)'; e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)'; }}
                    >
                      ✗ Not Marked
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
