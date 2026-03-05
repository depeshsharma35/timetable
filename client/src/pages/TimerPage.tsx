import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DashboardLayout } from '@/components/DashboardLayout';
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
  const circumference = 2 * Math.PI * 90;

  return (
    <DashboardLayout currentPage="timer" onLogout={handleLogout}>
      {/* Header */}
      <div className="mb-8 animate-slideUp">
        <h1 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', textTransform: 'uppercase', color: 'var(--foreground)', lineHeight: 1 }}>
          Focus Timer ⏱️
        </h1>
        <p style={{ color: 'var(--warning)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
          Pomodoro-style study breaks
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        {/* Timer Display */}
        <div className="md:col-span-2">
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '5px 5px 0px var(--foreground)',
            }}
          >
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--muted-foreground)', marginBottom: '24px' }}>
              Focus Break Timer
            </h2>

            {/* Circular Progress */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                {/* Background circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="#E8D9CC"
                  strokeWidth="10"
                />
                {/* Progress circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke={isRunning ? '#C17B5A' : '#D4A843'}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${(progress / 100) * circumference} ${circumference}`}
                  style={{ transition: 'stroke-dasharray 1s linear' }}
                />
              </svg>

              {/* Time Display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div
                  style={{
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 900,
                    fontSize: '3rem',
                    color: 'var(--foreground)',
                    lineHeight: 1,
                  }}
                >
                  {formatTime(timeLeft)}
                </div>
                <div
                  style={{
                    color: 'var(--muted-foreground)',
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginTop: '8px',
                  }}
                >
                  {duration} min session
                </div>
              </div>
            </div>

            {/* Duration Selector */}
            <div className="flex justify-center gap-3 mb-8">
              {[25, 30].map(min => (
                <button
                  key={min}
                  onClick={() => handleDurationChange(min)}
                  disabled={isRunning}
                  className="px-6 py-2 rounded-xl transition-all duration-200"
                  style={{
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    background: duration === min ? '#C17B5A' : 'var(--secondary)',
                    color: duration === min ? 'white' : 'var(--foreground)',
                    border: `2px solid ${duration === min ? 'var(--foreground)' : 'var(--border)'}`,
                    boxShadow: duration === min ? '3px 3px 0px var(--foreground)' : 'none',
                    opacity: isRunning ? 0.6 : 1,
                    cursor: isRunning ? 'not-allowed' : 'pointer',
                  }}
                >
                  {min}m
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-3 mb-4">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="button-primary px-8 py-3 flex items-center gap-2"
                style={{ background: isRunning ? '#4A9B7F' : '#C17B5A' }}
              >
                {isRunning ? (
                  <><Pause size={20} /> Pause</>
                ) : (
                  <><Play size={20} /> Start</>
                )}
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-xl transition-all duration-200 flex items-center gap-2"
                style={{
                  border: '2px solid var(--foreground)',
                  boxShadow: '3px 3px 0px var(--foreground)',
                  background: 'var(--secondary)',
                  color: 'var(--foreground)',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  fontSize: '0.85rem',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translate(-1px,-1px)'; e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)'; }}
              >
                <RotateCcw size={18} /> Reset
              </button>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className="px-4 py-3 rounded-xl transition-all duration-200"
                style={{
                  border: '2px solid var(--foreground)',
                  boxShadow: '3px 3px 0px var(--foreground)',
                  background: isMuted ? '#D4584518' : 'var(--secondary)',
                  color: isMuted ? 'var(--destructive)' : 'var(--foreground)',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translate(-1px,-1px)'; e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)'; }}
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>

            <p
              style={{
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 700,
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: isRunning ? 'var(--success)' : 'var(--muted-foreground)',
              }}
            >
              {isRunning ? '🔥 Timer is running... Stay focused!' : '✨ Ready to focus? Click Start to begin.'}
            </p>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-5">
          {/* Sessions Completed */}
          <div
            className="rounded-2xl p-6 text-center"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '4px 4px 0px var(--foreground)',
            }}
          >
            <p style={{ color: 'var(--muted-foreground)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
              Sessions Today
            </p>
            <div style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '3rem', color: '#C17B5A', lineHeight: 1 }}>
              {sessions}
            </div>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem', marginTop: '8px', fontFamily: 'Nunito Sans, sans-serif' }}>
              sessions completed
            </p>
          </div>

          {/* Tips */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: 'var(--card)',
              border: '2px solid var(--foreground)',
              boxShadow: '4px 4px 0px var(--foreground)',
            }}
          >
            <h3 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--foreground)', marginBottom: '12px' }}>
              💡 Focus Tips
            </h3>
            <ul className="space-y-2">
              {['Eliminate distractions', 'Keep phone away', 'Stay hydrated', 'Take breaks', 'Stretch regularly'].map((tip, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--muted-foreground)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontFamily: 'Nunito Sans, sans-serif',
                  }}
                >
                  <span
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#4A9B7F20',
                      border: '1.5px solid #4A9B7F',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      color: '#4A9B7F',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    ✓
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Start */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: '#D4A84318',
              border: '2px solid #D4A843',
              boxShadow: '4px 4px 0px #D4A843',
            }}
          >
            <h3 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--foreground)', marginBottom: '8px' }}>
              Quick Start ⚡
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '16px', lineHeight: 1.6 }}>
              Set your preferred duration and click Start to begin your focus session.
            </p>
            <button
              onClick={() => setIsRunning(true)}
              disabled={isRunning}
              className="button-primary w-full h-10 text-sm flex items-center justify-center gap-2"
              style={{ opacity: isRunning ? 0.6 : 1, cursor: isRunning ? 'not-allowed' : 'pointer' }}
            >
              <Play size={16} /> Start Now
            </button>
          </div>
        </div>
      </div>

      {/* Session History */}
      <div>
        <h2 style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--foreground)', marginBottom: '16px' }}>
          Today's Sessions
        </h2>

        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'var(--card)',
            border: '2px solid var(--foreground)',
            boxShadow: '4px 4px 0px var(--foreground)',
          }}
        >
          {sessions === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🎯</div>
              <p style={{ color: 'var(--muted-foreground)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.05em' }}>
                No sessions completed yet. Start your first focus session!
              </p>
            </div>
          ) : (
            Array.from({ length: sessions }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between transition-colors"
                style={{
                  padding: '16px 20px',
                  borderBottom: index < sessions - 1 ? '1px solid var(--border)' : 'none',
                  background: index % 2 === 0 ? 'var(--card)' : 'var(--secondary)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#4A9B7F0D'; }}
                onMouseLeave={e => { e.currentTarget.style.background = index % 2 === 0 ? 'var(--card)' : 'var(--secondary)'; }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-xl text-lg"
                    style={{ background: '#4A9B7F18', border: '2px solid #4A9B7F' }}
                  >
                    ✅
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, color: 'var(--foreground)', fontSize: '0.95rem' }}>
                      Session {index + 1}
                    </p>
                    <p style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem', fontFamily: 'Nunito Sans, sans-serif' }}>
                      {duration} minutes completed
                    </p>
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#4A9B7F',
                    background: '#4A9B7F18',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    border: '1.5px solid #4A9B7F',
                  }}
                >
                  Completed ✓
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
