import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
    toast.success('Attendance marked!');
  };

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
    toast.success('Record deleted');
  };

  const totalClasses = records.reduce((sum, r) => sum + r.total, 0);
  const totalPresent = records.reduce((sum, r) => sum + r.present, 0);
  const overallPercentage = calculatePercentage(totalPresent, totalClasses);

  return (
    <DashboardLayout currentPage="attendance" onLogout={handleLogout}>
      {/* Low Attendance Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md p-8 card-shadow animate-slideUp">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <AlertCircle className="text-warning" size={24} />
              </div>
              <h2 className="text-2xl font-bold">Attendance Alert</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              ⚠️ Your attendance in <span className="font-semibold text-foreground">{warningSubject}</span> is low. Don't bunk classes. Attend lectures regularly to maintain good academic standing.
            </p>
            <Button
              onClick={() => setShowWarning(false)}
              className="button-primary w-full"
            >
              I Understand
            </Button>
          </Card>
        </div>
      )}

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Attendance Tracker</h1>
          <p className="text-muted-foreground">Monitor and manage your class attendance</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="button-primary">
          <Plus size={20} className="mr-2" /> Add Subject
        </Button>
      </div>

      {/* Overall Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 card-shadow">
          <p className="text-muted-foreground text-sm mb-1">Total Classes</p>
          <h3 className="text-3xl font-bold">{totalClasses}</h3>
        </Card>

        <Card className="p-6 card-shadow">
          <p className="text-muted-foreground text-sm mb-1">Classes Attended</p>
          <h3 className="text-3xl font-bold">{totalPresent}</h3>
        </Card>

        <Card className={`p-6 card-shadow ${overallPercentage < 75 ? 'border-warning/50' : ''}`}>
          <p className="text-muted-foreground text-sm mb-1">Overall Attendance</p>
          <h3 className={`text-3xl font-bold ${overallPercentage < 75 ? 'text-warning' : 'text-success'}`}>
            {overallPercentage}%
          </h3>
        </Card>
      </div>

      {/* Add Subject Form */}
      {showForm && (
        <Card className="p-6 mb-8 card-shadow">
          <h2 className="text-xl font-bold mb-4">Add Attendance Record</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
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
              <label className="block text-sm font-medium mb-2">Total Classes *</label>
              <input
                type="number"
                placeholder="e.g., 20"
                value={formData.total}
                onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                className="input-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Classes Attended *</label>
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
            <Button onClick={handleAddRecord} className="button-primary">Add Record</Button>
            <Button onClick={() => setShowForm(false)} variant="outline" className="border-border hover:bg-secondary">Cancel</Button>
          </div>
        </Card>
      )}

      {/* Attendance Records */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Subject-wise Attendance</h2>
        <div className="space-y-4">
          {records.map(record => {
            const percentage = calculatePercentage(record.present, record.total);
            const isLow = percentage < 75;

            return (
              <Card key={record.id} className={`p-6 card-shadow ${isLow ? 'border-warning/50' : ''}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{record.subject}</h3>
                    <p className="text-sm text-muted-foreground">
                      {record.present} / {record.total} classes attended
                    </p>
                  </div>
                  <button onClick={() => handleDeleteRecord(record.id)} className="text-destructive hover:bg-destructive/10 p-2 rounded">
                    <Trash2 size={20} />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Attendance Percentage</span>
                    <span className={`text-lg font-bold ${isLow ? 'text-warning' : 'text-success'}`}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isLow ? 'bg-warning' : 'bg-success'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  {isLow && (
                    <p className="text-warning text-sm mt-2 flex items-center gap-1">
                      <AlertCircle size={16} /> Attendance below 75% threshold
                    </p>
                  )}
                </div>

                {/* Actions */}
                <Button
                  onClick={() => handleMarkAttendance(record.id)}
                  className="button-primary w-full"
                >
                  Mark Attended
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
