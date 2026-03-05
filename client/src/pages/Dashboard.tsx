import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card } from '@/components/ui/card';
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

  return (
    <DashboardLayout currentPage="dashboard" onLogout={handleLogout}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-muted-foreground">Here's your study dashboard overview</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 card-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Today's Classes</p>
              <h3 className="text-3xl font-bold">4</h3>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Calendar className="text-primary" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-6 card-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Attendance</p>
              <h3 className="text-3xl font-bold">87%</h3>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-success" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-6 card-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Study Time</p>
              <h3 className="text-3xl font-bold">2h 30m</h3>
            </div>
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
              <Clock className="text-warning" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Button
            onClick={() => setLocation('/timetable')}
            className="h-16 bg-card border border-border hover:bg-secondary text-foreground flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="text-primary" size={24} />
              <div className="text-left">
                <p className="font-semibold">Manage Timetable</p>
                <p className="text-xs text-muted-foreground">View and edit schedules</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-muted-foreground" />
          </Button>

          <Button
            onClick={() => setLocation('/attendance')}
            className="h-16 bg-card border border-border hover:bg-secondary text-foreground flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-3">
              <BarChart3 className="text-success" size={24} />
              <div className="text-left">
                <p className="font-semibold">Track Attendance</p>
                <p className="text-xs text-muted-foreground">Mark and monitor</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-muted-foreground" />
          </Button>

          <Button
            onClick={() => setLocation('/timer')}
            className="h-16 bg-card border border-border hover:bg-secondary text-foreground flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-3">
              <Clock className="text-warning" size={24} />
              <div className="text-left">
                <p className="font-semibold">Start Focus Timer</p>
                <p className="text-xs text-muted-foreground">Study break timer</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-muted-foreground" />
          </Button>
        </div>
      </div>

      {/* Today's Schedule */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Today's Schedule</h2>
        <Card className="p-6 card-shadow">
          <div className="space-y-4">
            {[
              { time: '09:00 AM', subject: 'Mathematics', room: 'Room 101', faculty: 'Dr. Smith' },
              { time: '11:00 AM', subject: 'Physics', room: 'Lab 2', faculty: 'Prof. Johnson' },
              { time: '01:00 PM', subject: 'Chemistry', room: 'Room 205', faculty: 'Dr. Williams' },
              { time: '03:00 PM', subject: 'English', room: 'Room 301', faculty: 'Ms. Brown' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors">
                <div className="flex items-center gap-4">
                  <div className="text-sm font-semibold text-primary min-w-20">{item.time}</div>
                  <div>
                    <p className="font-semibold text-foreground">{item.subject}</p>
                    <p className="text-sm text-muted-foreground">{item.room} • {item.faculty}</p>
                  </div>
                </div>
                <Button variant="ghost" className="text-primary hover:bg-primary/10">Mark Attended</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
