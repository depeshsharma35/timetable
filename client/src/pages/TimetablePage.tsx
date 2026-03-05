import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Edit2 } from 'lucide-react';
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

  return (
    <DashboardLayout currentPage="timetable" onLogout={handleLogout}>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Timetable Management</h1>
          <p className="text-muted-foreground">Manage your personal and college schedules</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="button-primary">
          <Plus size={20} className="mr-2" /> Add Class
        </Button>
      </div>

      {/* Add Class Form */}
      {showForm && (
        <Card className="p-6 mb-8 card-shadow">
          <h2 className="text-xl font-bold mb-4">Add New Class</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Day</label>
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
              <label className="block text-sm font-medium mb-2">Subject Name *</label>
              <input
                type="text"
                placeholder="e.g., Mathematics"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Time *</label>
              <input
                type="text"
                placeholder="e.g., 09:00 AM - 10:30 AM"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="input-base"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Room</label>
              <input
                type="text"
                placeholder="e.g., Room 101"
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Faculty Name</label>
              <input
                type="text"
                placeholder="e.g., Dr. Smith"
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Type</label>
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
            <Button onClick={handleAddClass} className="button-primary">Add Class</Button>
            <Button onClick={() => setShowForm(false)} variant="outline" className="border-border hover:bg-secondary">Cancel</Button>
          </div>
        </Card>
      )}

      {/* Timetable Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* College Timetable */}
        <div>
          <h2 className="text-2xl font-bold mb-4">College Timetable</h2>
          <Card className="p-6 card-shadow">
            {collegeClasses.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No college classes added yet</p>
            ) : (
              <div className="space-y-3">
                {collegeClasses.map(cls => (
                  <div key={cls.id} className="p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-foreground">{cls.subject}</p>
                        <p className="text-sm text-muted-foreground">{cls.day}</p>
                      </div>
                      <button onClick={() => handleDeleteClass(cls.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>⏰ {cls.time}</p>
                      <p>📍 {cls.room}</p>
                      {cls.faculty && <p>👨‍🏫 {cls.faculty}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Personal Timetable */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Personal Timetable</h2>
          <Card className="p-6 card-shadow">
            {personalClasses.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No personal classes added yet</p>
            ) : (
              <div className="space-y-3">
                {personalClasses.map(cls => (
                  <div key={cls.id} className="p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-foreground">{cls.subject}</p>
                        <p className="text-sm text-muted-foreground">{cls.day}</p>
                      </div>
                      <button onClick={() => handleDeleteClass(cls.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>⏰ {cls.time}</p>
                      {cls.room && <p>📍 {cls.room}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Weekly View */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Weekly Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {days.map(day => (
            <Card key={day} className="p-4 card-shadow">
              <p className="font-semibold text-sm mb-3 text-center">{day}</p>
              <div className="space-y-2">
                {classes.filter(c => c.day === day).map(cls => (
                  <div key={cls.id} className={`text-xs p-2 rounded text-center font-medium truncate ${
                    cls.type === 'college' 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-success/10 text-success'
                  }`}>
                    {cls.subject}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
