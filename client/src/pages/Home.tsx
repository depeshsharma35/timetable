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
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
              <BookOpen className="text-primary-foreground" size={20} />
            </div>
            <span className="font-bold text-lg font-sans">StudyHub</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => setPageState('login')}
              className="text-foreground hover:bg-secondary"
            >
              Login
            </Button>
            <Button
              onClick={() => setPageState('signup')}
              className="button-primary"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-slideUp">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Master Your <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Academic Schedule</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Organize your timetables, track attendance, manage focus breaks, and excel in your studies. All in one beautiful, intuitive platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => setPageState('signup')}
                className="button-primary h-12 px-8 text-base"
              >
                Get Started <ArrowRight size={20} className="ml-2" />
              </Button>
              <Button
                variant="outline"
                onClick={() => setPageState('login')}
                className="h-12 px-8 text-base border-border hover:bg-secondary"
              >
                Sign In
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-success" />
                <span>Free to use</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-success" />
                <span>No credit card</span>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-full min-h-96 hidden md:flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl blur-3xl" />
            <div className="relative space-y-4 w-full max-w-sm">
              {/* Floating Cards */}
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border animate-slideUp" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="text-primary" size={20} />
                  </div>
                  <h3 className="font-semibold">Smart Timetable</h3>
                </div>
                <p className="text-sm text-muted-foreground">Organize classes by day, time, and room</p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border animate-slideUp " style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <BarChart3 className="text-success" size={20} />
                  </div>
                  <h3 className="font-semibold">Attendance Track</h3>
                </div>
                <p className="text-sm text-muted-foreground">Monitor your attendance percentage</p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border animate-slideUp" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Clock className="text-warning" size={20} />
                  </div>
                  <h3 className="font-semibold">Focus Timer</h3>
                </div>
                <p className="text-sm text-muted-foreground">Pomodoro-style study breaks</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed specifically for students to stay organized and productive
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: BookOpen,
              title: 'Dual Timetable',
              description: 'Create your personal schedule and sync with official college timetables'
            },
            {
              icon: BarChart3,
              title: 'Attendance Tracking',
              description: 'Automatic percentage calculation with low-attendance alerts'
            },
            {
              icon: Clock,
              title: 'Focus Timer',
              description: 'Customizable study breaks up to 30 minutes with alarm notifications'
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20 text-center">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-12 border border-primary/20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to boost your productivity?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already using StudyHub to manage their academic life
          </p>
          <Button
            onClick={() => setPageState('signup')}
            className="button-primary h-12 px-8 text-base"
          >
            Create Your Account <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-secondary/30">
        <div className="container text-center text-muted-foreground">
          <p>&copy; 2026 StudyHub. Designed for students, by students.</p>
        </div>
      </footer>
    </div>
  );
}
