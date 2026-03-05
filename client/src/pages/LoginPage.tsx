import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginPageProps {
  onSuccess: () => void;
  onSignUp: () => void;
}

export function LoginPage({ onSuccess, onSignUp }: LoginPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify({
        email: data.email,
        name: data.email.split('@')[0],
      }));

      toast.success('Login successful!');
      onSuccess();
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'var(--background)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Blob Decorations */}
      <div style={{ position: 'fixed', top: '-60px', left: '-60px', width: '280px', height: '240px', background: '#D4A843', borderRadius: '60% 40% 70% 50% / 50% 60% 40% 70%', opacity: 0.8, zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-50px', right: '-50px', width: '240px', height: '200px', background: '#4A9B7F', borderRadius: '50% 70% 40% 60% / 40% 60% 70% 50%', opacity: 0.75, zIndex: 0 }} />
      <div style={{ position: 'fixed', top: '40%', right: '-80px', width: '200px', height: '180px', background: '#C17B5A', borderRadius: '40% 60% 50% 70% / 60% 40% 70% 50%', opacity: 0.6, zIndex: 0 }} />

      <div className="w-full max-w-md" style={{ position: 'relative', zIndex: 1 }}>
        {/* Card */}
        <div
          className="rounded-3xl p-8"
          style={{
            background: 'var(--card)',
            border: '3px solid var(--foreground)',
            boxShadow: '8px 8px 0px var(--foreground)',
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 flex items-center justify-center rounded-2xl mx-auto mb-4 text-3xl animate-wiggle"
              style={{
                background: '#C17B5A',
                border: '2px solid var(--foreground)',
                boxShadow: '4px 4px 0px var(--foreground)',
              }}
            >
              🔐
            </div>
            <h1
              style={{
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 900,
                fontSize: '2rem',
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                color: 'var(--foreground)',
              }}
            >
              Welcome Back
            </h1>
            <p style={{ color: 'var(--primary)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
              Sign in to StudyHub
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Field */}
            <div>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--foreground)',
                  marginBottom: '8px',
                }}
              >
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail
                  style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }}
                  size={18}
                />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="you@example.com"
                  className="input-base"
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.email && (
                <p style={{ color: 'var(--destructive)', fontSize: '0.8rem', marginTop: '4px', fontWeight: 600, fontFamily: 'Nunito, sans-serif' }}>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--foreground)',
                  marginBottom: '8px',
                }}
              >
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock
                  style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }}
                  size={18}
                />
                <input
                  {...register('password')}
                  type="password"
                  placeholder="••••••••"
                  className="input-base"
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.password && (
                <p style={{ color: 'var(--destructive)', fontSize: '0.8rem', marginTop: '4px', fontWeight: 600, fontFamily: 'Nunito, sans-serif' }}>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" style={{ accentColor: 'var(--primary)' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', fontFamily: 'Nunito Sans, sans-serif', fontWeight: 600 }}>
                  Remember me
                </span>
              </label>
              <a
                href="#"
                style={{ fontSize: '0.85rem', color: 'var(--primary)', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}
              >
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="button-primary w-full h-12 text-base flex items-center justify-center gap-2"
              style={{ opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? 'Signing in...' : 'Sign In'} <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div style={{ textAlign: 'center', margin: '24px 0', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '50% 0 0', borderTop: '2px dashed var(--border)' }} />
            <span
              style={{
                position: 'relative',
                background: 'var(--card)',
                padding: '0 12px',
                fontSize: '0.8rem',
                color: 'var(--muted-foreground)',
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              Don't have an account?
            </span>
          </div>

          {/* Sign Up Link */}
          <button
            onClick={onSignUp}
            className="w-full h-12 text-base rounded-xl transition-all duration-200 flex items-center justify-center"
            style={{
              border: '2px solid var(--foreground)',
              boxShadow: '3px 3px 0px var(--foreground)',
              background: 'var(--secondary)',
              color: 'var(--foreground)',
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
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
            Create Account
          </button>
        </div>

        {/* Footer */}
        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '16px', fontFamily: 'Nunito Sans, sans-serif' }}>
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
