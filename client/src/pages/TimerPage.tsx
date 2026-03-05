import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { toast } from 'sonner';

export default function TimerPage() {
  const [, setLocation] = useLocation();
  const [duration, setDuration] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      setLocation('/');
    }
  }, [setLocation]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      playAlarm();
      setIsRunning(false);
      setSessions(sessions + 1);
      toast.success('Focus session completed! Great job!');
      setTimeLeft(duration * 60);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, duration, sessions]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setLocation('/');
  };

  const playAlarm = () => {
    if (!isMuted) {
      // Create a simple beep sound using Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = 800;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    }
  };

  const handleDurationChange = (newDuration: number) => {
    if (!isRunning) {
      setDuration(newDuration);
      setTimeLeft(newDuration * 60);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(duration * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((duration * 60 - timeLeft) / (duration * 60)) * 100;

  return (
    <DashboardLayout currentPage="timer" onLogout={handleLogout}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Focus Break Timer</h1>
        <p className="text-muted-foreground">Pomodoro-style study breaks for better productivity</p>
      </div>

      {/* Main Timer */}
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {/* Timer Display */}
        <div className="md:col-span-2">
          <Card className="p-12 card-shadow text-center">
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-muted-foreground mb-4">Focus Break Timer</h2>
              
              {/* Circular Progress */}
              <div className="relative w-64 h-64 mx-auto mb-8">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                  {/* Background circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-secondary"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={`${(progress / 100) * 565.48} 565.48`}
                    className="text-primary transition-all duration-1000"
                  />
                </svg>
                
                {/* Time Display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-6xl font-bold text-foreground font-sans">
                    {formatTime(timeLeft)}
                  </div>
                  <div className="text-muted-foreground mt-2">{duration} min session</div>
                </div>
              </div>

              {/* Duration Selector */}
              <div className="flex justify-center gap-3 mb-8">
                {[25, 30].map(min => (
                  <Button
                    key={min}
                    onClick={() => handleDurationChange(min)}
                    disabled={isRunning}
                    className={`px-6 py-2 rounded-lg font-medium transition-all ${
                      duration === min
                        ? 'button-primary'
                        : 'bg-secondary text-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {min}m
                  </Button>
                ))}
              </div>

              {/* Controls */}
              <div className="flex justify-center gap-4 mb-6">
                <Button
                  onClick={() => setIsRunning(!isRunning)}
                  className="button-primary px-8 py-3"
                >
                  {isRunning ? (
                    <>
                      <Pause size={20} className="mr-2" /> Pause
                    </>
                  ) : (
                    <>
                      <Play size={20} className="mr-2" /> Start
                    </>
                  )}
                </Button>

                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-border hover:bg-secondary px-8 py-3"
                >
                  <RotateCcw size={20} className="mr-2" /> Reset
                </Button>

                <Button
                  onClick={() => setIsMuted(!isMuted)}
                  variant="outline"
                  className="border-border hover:bg-secondary px-4 py-3"
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </Button>
              </div>

              {/* Info */}
              <p className="text-sm text-muted-foreground">
                {isRunning ? 'Timer is running... Stay focused!' : 'Ready to focus? Click Start to begin.'}
              </p>
            </div>
          </Card>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          {/* Sessions Completed */}
          <Card className="p-6 card-shadow text-center">
            <p className="text-muted-foreground text-sm mb-2">Sessions Completed</p>
            <h3 className="text-4xl font-bold text-primary">{sessions}</h3>
            <p className="text-xs text-muted-foreground mt-2">Today</p>
          </Card>

          {/* Tips */}
          <Card className="p-6 card-shadow">
            <h3 className="font-semibold mb-3">💡 Focus Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>✓ Eliminate distractions</li>
              <li>✓ Keep phone away</li>
              <li>✓ Stay hydrated</li>
              <li>✓ Take breaks</li>
              <li>✓ Stretch regularly</li>
            </ul>
          </Card>

          {/* Quick Start */}
          <Card className="p-6 card-shadow bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <h3 className="font-semibold mb-2">Quick Start</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Set your preferred duration and click Start to begin your focus session.
            </p>
            <Button
              onClick={() => setIsRunning(true)}
              disabled={isRunning}
              className="button-primary w-full"
            >
              Start Now
            </Button>
          </Card>
        </div>
      </div>

      {/* Session History */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Today's Sessions</h2>
        <Card className="p-6 card-shadow">
          {sessions === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No sessions completed yet. Start your first focus session!
            </p>
          ) : (
            <div className="space-y-3">
              {Array.from({ length: sessions }).map((_, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                      <span className="text-success font-semibold">✓</span>
                    </div>
                    <div>
                      <p className="font-semibold">Session {index + 1}</p>
                      <p className="text-sm text-muted-foreground">{duration} minutes completed</p>
                    </div>
                  </div>
                  <span className="text-sm text-success font-medium">Completed</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
