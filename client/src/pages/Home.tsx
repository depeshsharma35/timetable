declare module 'lucide-react';

import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, BarChart3, Clock, CheckCircle } from 'lucide-react';
import { LoginPage } from './LoginPage';
import { SignUpPage } from './SignUpPage';

type PageState = 'home' | 'login' | 'signup';

export default function Home() {
  const [pageState, setPageState] = useState<PageState>('home');
  const [, setLocation] = useLocation();

  const handleLoginSuccess = () => {
    setLocation('/dashboard');
  };

  if (pageState === 'login') {
    return <LoginPage onSuccess={handleLoginSuccess} onSignUp={() => setPageState('signup')} />;
  }

  if (pageState === 'signup') {
    return <SignUpPage onSuccess={handleLoginSuccess} onLogin={() => setPageState('login')} />;
  }

  return (
    <div className="min-h-screen overflow-hidden" style={{ background: 'var(--background)', position: 'relative' }}>
      {/* Blob Decorations - Top Left */}
      <div
        style={{
          position: 'fixed',
          top: '-60px',
          left: '-60px',
          width: '300px',
          height: '260px',
          background: '#D4A843',
          borderRadius: '60% 40% 70% 50% / 50% 60% 40% 70%',
          opacity: 0.85,
          zIndex: 0,
        }}
      />
      {/* Blob - Top Right */}
      <div
        style={{
          position: 'fixed',
          top: '-40px',
          right: '-80px',
          width: '280px',
          height: '220px',
          background: '#C17B5A',
          borderRadius: '40% 60% 50% 70% / 60% 40% 70% 50%',
          opacity: 0.8,
          zIndex: 0,
        }}
      />
      {/* Blob - Bottom Left */}
      <div
        style={{
          position: 'fixed',
          bottom: '-60px',
          left: '-40px',
          width: '240px',
          height: '200px',
          background: '#4A9B7F',
          borderRadius: '50% 70% 40% 60% / 40% 60% 70% 50%',
          opacity: 0.75,
          zIndex: 0,
        }}
      />
      {/* Blob - Bottom Right */}
      <div
        style={{
          position: 'fixed',
          bottom: '-50px',
          right: '-50px',
          width: '220px',
          height: '180px',
          background: '#D4A843',
          borderRadius: '70% 30% 50% 60% / 60% 70% 30% 50%',
          opacity: 0.7,
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Navigation */}
        <nav
          style={{
            background: 'rgba(250, 246, 240, 0.9)',
            backdropFilter: 'blur(12px)',
            borderBottom: '3px solid var(--border)',
            position: 'sticky',
            top: 0,
            zIndex: 40,
          }}
        >
          <div className="container flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-2xl"
                style={{
                  background: 'var(--primary)',
                  border: '2px solid var(--foreground)',
                  boxShadow: '3px 3px 0px var(--foreground)',
                }}
              >
                <BookOpen style={{ color: 'white' }} size={20} />
              </div>
              <span
                style={{
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--foreground)',
                }}
              >
                StudyHub
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPageState('login')}
                className="px-5 py-2 rounded-xl transition-all duration-200"
                style={{
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  color: 'var(--foreground)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--secondary)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
              >
                Login
              </button>
              <button
                onClick={() => setPageState('signup')}
                className="button-primary px-5 py-2 text-sm"
              >
                Sign Up
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="container py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-slideUp">
              <div
                className="inline-block px-4 py-2 rounded-full"
                style={{
                  background: '#D4A843',
                  border: '2px solid var(--foreground)',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--foreground)',
                }}
              >
                🎒 Student Planner
              </div>

              <h1
                style={{
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  lineHeight: 1.1,
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  color: 'var(--foreground)',
                }}
              >
                Master Your{' '}
                <span style={{ color: 'var(--primary)' }}>Academic</span>{' '}
                Schedule
              </h1>

              <p
                style={{
                  fontSize: '1.1rem',
                  color: 'var(--muted-foreground)',
                  maxWidth: '480px',
                  lineHeight: 1.7,
                  fontFamily: 'Nunito Sans, sans-serif',
                }}
              >
                Organize your timetables, track attendance, manage focus breaks, and excel in your studies — all in one fun, intuitive platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setPageState('signup')}
                  className="button-primary h-12 px-8 text-base flex items-center gap-2"
                >
                  Get Started <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => setPageState('login')}
                  className="h-12 px-8 text-base rounded-xl flex items-center justify-center gap-2 transition-all duration-200"
                  style={{
                    border: '2px solid var(--foreground)',
                    boxShadow: '3px 3px 0px var(--foreground)',
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    background: 'var(--card)',
                    color: 'var(--foreground)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-1px, -1px)';
                    e.currentTarget.style.boxShadow = '4px 4px 0px var(--foreground)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = '';
                    e.currentTarget.style.boxShadow = '3px 3px 0px var(--foreground)';
                  }}
                >
                  Sign In
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--muted-foreground)' }}>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                  <span style={{ fontWeight: 600 }}>Free to use</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                  <span style={{ fontWeight: 600 }}>No credit card</span>
                </div>
              </div>
            </div>

            {/* Right Visual — Schedule Preview Card */}
            <div className="relative hidden md:flex items-center justify-center">
              <div
                className="w-full max-w-sm relative"
                style={{ transform: 'rotate(2deg)' }}
              >
                {/* Main schedule card */}
                <div
                  className="rounded-3xl p-6 animate-float"
                  style={{
                    background: 'var(--card)',
                    border: '3px solid var(--foreground)',
                    boxShadow: '8px 8px 0px var(--foreground)',
                  }}
                >
                  <h2
                    style={{
                      fontFamily: 'Nunito, sans-serif',
                      fontWeight: 900,
                      fontSize: '2rem',
                      textTransform: 'uppercase',
                      textAlign: 'center',
                      color: 'var(--foreground)',
                      marginBottom: '4px',
                    }}
                  >
                    Schedule
                  </h2>
                  <p
                    style={{
                      textAlign: 'center',
                      color: 'var(--primary)',
                      fontFamily: 'Nunito, sans-serif',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      marginBottom: '16px',
                    }}
                  >
                    StudyHub
                  </p>

                  {/* Mini schedule table */}
                  <div style={{ border: '2px solid var(--foreground)', borderRadius: '8px', overflow: 'hidden' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '80px repeat(4, 1fr)',
                        background: '#F5EDE3',
                        borderBottom: '2px solid var(--foreground)',
                      }}
                    >
                      {['TIME', 'MON', 'TUE', 'WED', 'THU'].map(h => (
                        <div
                          key={h}
                          style={{
                            padding: '6px 4px',
                            textAlign: 'center',
                            fontFamily: 'Nunito, sans-serif',
                            fontWeight: 800,
                            fontSize: '10px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: 'var(--foreground)',
                            borderRight: '1px solid var(--foreground)',
                          }}
                        >
                          {h}
                        </div>
                      ))}
                    </div>
                    {['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'].map((time, row) => (
                      <div
                        key={time}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '80px repeat(4, 1fr)',
                          borderBottom: row < 3 ? '1px solid var(--foreground)' : 'none',
                          background: row % 2 === 0 ? '#FAF6F0' : 'white',
                        }}
                      >
                        <div
                          style={{
                            padding: '8px 4px',
                            textAlign: 'center',
                            fontFamily: 'Nunito, sans-serif',
                            fontWeight: 700,
                            fontSize: '9px',
                            color: 'var(--muted-foreground)',
                            borderRight: '1px solid var(--foreground)',
                            background: '#F5EDE3',
                          }}
                        >
                          {time}
                        </div>
                        {[0, 1, 2, 3].map(col => (
                          <div
                            key={col}
                            style={{
                              height: '32px',
                              borderRight: col < 3 ? '1px solid var(--border)' : 'none',
                              background: (row === 0 && col === 0) ? '#C17B5A22' : (row === 1 && col === 2) ? '#4A9B7F22' : (row === 2 && col === 1) ? '#D4A84322' : 'transparent',
                            }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating badge */}
                <div
                  className="absolute -top-4 -right-4 w-16 h-16 flex items-center justify-center rounded-full text-2xl animate-wiggle"
                  style={{
                    background: '#D4A843',
                    border: '3px solid var(--foreground)',
                    boxShadow: '3px 3px 0px var(--foreground)',
                  }}
                >
                  📚
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-20">
          <div className="text-center mb-12">
            <h2
              style={{
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                textTransform: 'uppercase',
                color: 'var(--foreground)',
              }}
            >
              Everything You Need
            </h2>
            <p style={{ color: 'var(--muted-foreground)', maxWidth: '500px', margin: '12px auto 0', lineHeight: 1.7 }}>
              Powerful features designed specifically for students to stay organized and productive
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Dual Timetable',
                description: 'Create your personal schedule and sync with official college timetables',
                bg: '#C17B5A',
                light: '#C17B5A15',
                emoji: '📅',
              },
              {
                icon: BarChart3,
                title: 'Attendance Tracking',
                description: 'Automatic percentage calculation with low-attendance alerts',
                bg: '#4A9B7F',
                light: '#4A9B7F15',
                emoji: '📊',
              },
              {
                icon: Clock,
                title: 'Focus Timer',
                description: 'Customizable study breaks up to 30 minutes with alarm notifications',
                bg: '#D4A843',
                light: '#D4A84315',
                emoji: '⏱️',
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl p-6 transition-all duration-200"
                  style={{
                    background: 'var(--card)',
                    border: '2px solid var(--foreground)',
                    boxShadow: '5px 5px 0px var(--foreground)',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translate(-2px, -2px)';
                    e.currentTarget.style.boxShadow = '7px 7px 0px var(--foreground)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = '';
                    e.currentTarget.style.boxShadow = '5px 5px 0px var(--foreground)';
                  }}
                >
                  <div className="text-3xl mb-4">{feature.emoji}</div>
                  <div
                    className="w-12 h-12 flex items-center justify-center rounded-xl mb-4"
                    style={{ background: feature.light }}
                  >
                    <Icon size={24} style={{ color: feature.bg }} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'Nunito, sans-serif',
                      fontWeight: 800,
                      fontSize: '1.1rem',
                      color: 'var(--foreground)',
                      marginBottom: '8px',
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container py-20 text-center">
          <div
            className="rounded-3xl p-12"
            style={{
              background: 'var(--primary)',
              border: '3px solid var(--foreground)',
              boxShadow: '8px 8px 0px var(--foreground)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                width: '150px',
                height: '150px',
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '60% 40% 70% 50% / 50% 60% 40% 70%',
              }}
            />
            <h2
              style={{
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                textTransform: 'uppercase',
                color: 'white',
                marginBottom: '12px',
                position: 'relative',
              }}
            >
              Ready to boost your productivity?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '24px', fontSize: '1rem', position: 'relative' }}>
              Join thousands of students who are already using StudyHub to manage their academic life
            </p>
            <button
              onClick={() => setPageState('signup')}
              className="inline-flex items-center gap-2 h-12 px-8 text-base rounded-xl transition-all duration-200"
              style={{
                background: 'var(--foreground)',
                color: 'var(--background)',
                border: '2px solid white',
                boxShadow: '3px 3px 0px rgba(255,255,255,0.5)',
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                position: 'relative',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translate(-1px, -1px)';
                e.currentTarget.style.boxShadow = '4px 4px 0px rgba(255,255,255,0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '3px 3px 0px rgba(255,255,255,0.5)';
              }}
            >
              Create Your Account <ArrowRight size={20} />
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            borderTop: '3px solid var(--border)',
            padding: '24px 0',
            textAlign: 'center',
            background: 'var(--secondary)',
          }}
        >
          <p style={{ color: 'var(--muted-foreground)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>
            © 2026 StudyHub — Designed for students, by students.
          </p>
        </footer>
      </div>
    </div>
  );
}
