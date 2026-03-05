import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <DashboardLayout currentPage="settings" onLogout={handleLogout}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <Card className="p-8 card-shadow max-w-2xl">
          <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-base"
              />
            </div>

            <Button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="button-primary"
            >
              <Save size={20} className="mr-2" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </Card>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <Card className="p-8 card-shadow max-w-2xl">
          <h2 className="text-2xl font-bold mb-6">Change Password</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Current Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={formData.currentPassword}
                onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Confirm New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="input-base"
              />
            </div>

            <Button
              onClick={handleChangePassword}
              disabled={isSaving}
              className="button-primary"
            >
              <Lock size={20} className="mr-2" />
              {isSaving ? 'Updating...' : 'Update Password'}
            </Button>
          </div>
        </Card>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <Card className="p-8 card-shadow max-w-2xl">
          <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
          
          <div className="space-y-6">
            <label className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary transition-colors">
              <input
                type="checkbox"
                checked={formData.attendanceAlerts}
                onChange={(e) => setFormData({ ...formData, attendanceAlerts: e.target.checked })}
                className="w-5 h-5 rounded border-border"
              />
              <div className="flex-1">
                <p className="font-semibold">Attendance Alerts</p>
                <p className="text-sm text-muted-foreground">Get notified when attendance is below 75%</p>
              </div>
            </label>

            <label className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary transition-colors">
              <input
                type="checkbox"
                checked={formData.classReminders}
                onChange={(e) => setFormData({ ...formData, classReminders: e.target.checked })}
                className="w-5 h-5 rounded border-border"
              />
              <div className="flex-1">
                <p className="font-semibold">Class Reminders</p>
                <p className="text-sm text-muted-foreground">Receive reminders before your classes</p>
              </div>
            </label>

            <label className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary transition-colors">
              <input
                type="checkbox"
                checked={formData.timerNotifications}
                onChange={(e) => setFormData({ ...formData, timerNotifications: e.target.checked })}
                className="w-5 h-5 rounded border-border"
              />
              <div className="flex-1">
                <p className="font-semibold">Timer Notifications</p>
                <p className="text-sm text-muted-foreground">Get notified when focus sessions end</p>
              </div>
            </label>

            <Button
              onClick={handleSaveNotifications}
              disabled={isSaving}
              className="button-primary"
            >
              <Bell size={20} className="mr-2" />
              {isSaving ? 'Saving...' : 'Save Preferences'}
            </Button>
          </div>
        </Card>
      )}

      {/* Appearance Tab */}
      {activeTab === 'appearance' && (
        <Card className="p-8 card-shadow max-w-2xl">
          <h2 className="text-2xl font-bold mb-6">Appearance</h2>
          
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium mb-4">Theme</p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={toggleTheme}
                  className={`p-6 rounded-lg border-2 transition-all ${
                    theme === 'light'
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="text-2xl mb-2">☀️</div>
                  <p className="font-semibold">Light Mode</p>
                  <p className="text-xs text-muted-foreground">Bright and clean</p>
                </button>

                <button
                  onClick={toggleTheme}
                  className={`p-6 rounded-lg border-2 transition-all ${
                    theme === 'dark'
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="text-2xl mb-2">🌙</div>
                  <p className="font-semibold">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Easy on the eyes</p>
                </button>
              </div>
            </div>

            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Current theme: <span className="font-semibold text-foreground capitalize">{theme} Mode</span>
              </p>
            </div>
          </div>
        </Card>
      )}
    </DashboardLayout>
  );
}
