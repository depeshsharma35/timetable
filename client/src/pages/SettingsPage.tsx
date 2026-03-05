import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { User, Lock, Bell, Palette, Save } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '@/contexts/ThemeContext';

interface UserData {
  name: string;
  email: string;
}

export default function SettingsPage() {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    attendanceAlerts: true,
    classReminders: true,
    timerNotifications: true,
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      setLocation('/');
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setFormData(prev => ({
      ...prev,
      name: parsedUser.name,
      email: parsedUser.email,
    }));
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setLocation('/');
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedUser = {
        name: formData.name,
        email: formData.email,
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);

      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success('Password changed successfully!');
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      }));
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveNotifications = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      localStorage.setItem('notificationSettings', JSON.stringify({
        attendanceAlerts: formData.attendanceAlerts,
        classReminders: formData.classReminders,
        timerNotifications: formData.timerNotifications,
      }));

      toast.success('Notification settings updated!');
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) return null;

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User, emoji: '👤', color: '#C17B5A' },
    { id: 'security', label: 'Security', icon: Lock, emoji: '🔐', color: '#4A9B7F' },
    { id: 'notifications', label: 'Notifications', icon: Bell, emoji: '🔔', color: '#D4A843' },
    { id: 'appearance', label: 'Appearance', icon: Palette, emoji: '🎨', color: '#E8836A' },
  ];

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

  const activeTabColor = tabs.find(t => t.id === activeTab)?.color || '#C17B5A';

  return (
    <DashboardLayout currentPage="settings" onLogout={handleLogout}>
      {/* Header */}
      <div className="mb-8 animate-slideUp">
        <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', textTransform: 'uppercase', color: 'var(--foreground)', lineHeight: 1 }}>
          Settings ⚙️
        </h1>
        <p style={{ color: 'var(--muted-foreground)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
          Manage your account and preferences
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all duration-200"
              style={{
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 800,
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                background: isActive ? tab.color : 'var(--secondary)',
                color: isActive ? 'white' : 'var(--foreground)',
                border: `2px solid ${isActive ? 'var(--foreground)' : 'var(--border)'}`,
                boxShadow: isActive ? `3px 3px 0px var(--foreground)` : 'none',
                transform: isActive ? 'translate(-1px, -1px)' : '',
              }}
              onMouseEnter={e => {
                if (!isActive) e.currentTarget.style.background = 'var(--muted)';
              }}
              onMouseLeave={e => {
                if (!isActive) e.currentTarget.style.background = 'var(--secondary)';
              }}
            >
              <span>{tab.emoji}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="max-w-2xl">
        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div
            className="rounded-2xl p-6 animate-slideUp"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '5px 5px 0px var(--foreground)',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl"
                style={{ background: '#C17B5A18', border: '2px solid #C17B5A' }}
              >
                👤
              </div>
              <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
                Profile Information
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-base"
                />
              </div>

              <div>
                <label style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-base"
                />
              </div>

              <button
                onClick={handleSaveProfile}
                disabled={isSaving}
                className="button-primary h-11 px-6 text-sm flex items-center gap-2"
                style={{ opacity: isSaving ? 0.7 : 1 }}
              >
                <Save size={18} />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div
            className="rounded-2xl p-6 animate-slideUp"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '5px 5px 0px var(--foreground)',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl"
                style={{ background: '#4A9B7F18', border: '2px solid #4A9B7F' }}
              >
                🔐
              </div>
              <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
                Change Password
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <label style={labelStyle}>Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={formData.currentPassword}
                  onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                  className="input-base"
                />
              </div>

              <div>
                <label style={labelStyle}>New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  className="input-base"
                />
              </div>

              <div>
                <label style={labelStyle}>Confirm New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="input-base"
                />
              </div>

              <button
                onClick={handleChangePassword}
                disabled={isSaving}
                className="button-primary h-11 px-6 text-sm flex items-center gap-2"
                style={{ background: '#4A9B7F', opacity: isSaving ? 0.7 : 1 }}
              >
                <Lock size={18} />
                {isSaving ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div
            className="rounded-2xl p-6 animate-slideUp"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '5px 5px 0px var(--foreground)',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl"
                style={{ background: '#D4A84318', border: '2px solid #D4A843' }}
              >
                🔔
              </div>
              <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
                Notifications
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  key: 'attendanceAlerts' as const,
                  label: 'Attendance Alerts',
                  desc: 'Get notified when attendance is below 75%',
                  emoji: '⚠️',
                },
                {
                  key: 'classReminders' as const,
                  label: 'Class Reminders',
                  desc: 'Receive reminders before your classes',
                  emoji: '⏰',
                },
                {
                  key: 'timerNotifications' as const,
                  label: 'Timer Notifications',
                  desc: 'Get notified when focus sessions end',
                  emoji: '🔔',
                },
              ].map(item => (
                <label
                  key={item.key}
                  className="flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200"
                  style={{
                    background: 'var(--secondary)',
                    border: '2px solid var(--border)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#D4A843'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  <input
                    type="checkbox"
                    checked={formData[item.key]}
                    onChange={(e) => setFormData({ ...formData, [item.key]: e.target.checked })}
                    className="w-5 h-5 rounded"
                    style={{ accentColor: '#D4A843', flexShrink: 0 }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span>{item.emoji}</span>
                      <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: 'var(--foreground)', fontSize: '0.95rem' }}>
                        {item.label}
                      </p>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', fontFamily: 'Nunito Sans, sans-serif' }}>
                      {item.desc}
                    </p>
                  </div>
                </label>
              ))}

              <button
                onClick={handleSaveNotifications}
                disabled={isSaving}
                className="button-primary h-11 px-6 text-sm flex items-center gap-2"
                style={{ background: '#D4A843', opacity: isSaving ? 0.7 : 1 }}
              >
                <Bell size={18} />
                {isSaving ? 'Saving...' : 'Save Preferences'}
              </button>
            </div>
          </div>
        )}

        {/* Appearance Tab */}
        {activeTab === 'appearance' && (
          <div
            className="rounded-2xl p-6 animate-slideUp"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '5px 5px 0px var(--foreground)',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl"
                style={{ background: '#E8836A18', border: '2px solid #E8836A' }}
              >
                🎨
              </div>
              <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)' }}>
                Appearance
              </h2>
            </div>

            <p style={{ ...labelStyle, marginBottom: '16px' }}>Theme</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'light', label: 'Light Mode', emoji: '☀️', desc: 'Bright and clean', bg: '#FAF6F0' },
                { id: 'dark', label: 'Dark Mode', emoji: '🌙', desc: 'Easy on the eyes', bg: '#2C1810' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={toggleTheme}
                  className="p-6 rounded-2xl transition-all duration-200"
                  style={{
                    border: `2px solid ${theme === t.id ? 'var(--foreground)' : 'var(--border)'}`,
                    boxShadow: theme === t.id ? '4px 4px 0px var(--foreground)' : 'none',
                    background: theme === t.id ? `${activeTabColor}15` : 'var(--secondary)',
                    transform: theme === t.id ? 'translate(-1px, -1px)' : '',
                  }}
                  onMouseEnter={e => {
                    if (theme !== t.id) {
                      e.currentTarget.style.borderColor = 'var(--foreground)';
                      e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (theme !== t.id) {
                      e.currentTarget.style.borderColor = 'var(--border)';
                      e.currentTarget.style.boxShadow = 'none';
                    }
                  }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{t.emoji}</div>
                  <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '0.95rem', color: 'var(--foreground)' }}>{t.label}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '4px' }}>{t.desc}</p>
                </button>
              ))}
            </div>

            <div
              className="mt-4 p-4 rounded-xl"
              style={{ background: 'var(--secondary)', border: '1.5px dashed var(--border)' }}
            >
              <p style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>
                Current theme:{' '}
                <span style={{ color: 'var(--foreground)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {theme} Mode
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
