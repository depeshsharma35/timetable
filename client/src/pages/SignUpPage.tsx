import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignUpFormData = z.infer<typeof signupSchema>;

interface SignUpPageProps {
  onSuccess: () => void;
  onLogin: () => void;
}

export function SignUpPage({ onSuccess, onLogin }: SignUpPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify({
        email: data.email,
        name: data.name,
      }));

      toast.success('Account created successfully!');
      onSuccess();
    } catch (error) {
      toast.error('Sign up failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const labelStyle = {
    display: 'block',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: 700,
    fontSize: '0.8rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
    color: 'var(--foreground)',
    marginBottom: '8px',
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 py-8"
      style={{ background: 'var(--background)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Blob Decorations */}
      <div style={{ position: 'fixed', top: '-60px', right: '-60px', width: '280px', height: '240px', background: '#C17B5A', borderRadius: '40% 60% 50% 70% / 60% 40% 70% 50%', opacity: 0.8, zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-50px', left: '-50px', width: '240px', height: '200px', background: '#D4A843', borderRadius: '60% 40% 70% 50% / 50% 60% 40% 70%', opacity: 0.75, zIndex: 0 }} />
      <div style={{ position: 'fixed', top: '30%', left: '-80px', width: '180px', height: '160px', background: '#4A9B7F', borderRadius: '50% 70% 40% 60% / 40% 60% 70% 50%', opacity: 0.6, zIndex: 0 }} />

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
              className="w-16 h-16 flex items-center justify-center rounded-2xl mx-auto mb-4 text-3xl animate-float"
              style={{
                background: '#4A9B7F',
                border: '2px solid var(--foreground)',
                boxShadow: '4px 4px 0px var(--foreground)',
              }}
            >
              🎒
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
              Create Account
            </h1>
            <p style={{ color: 'var(--success)', fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>
              Join StudyHub Today
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name Field */}
            <div>
              <label style={labelStyle}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }} size={18} />
                <input
                  {...register('name')}
                  type="text"
                  placeholder="John Doe"
                  className="input-base"
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.name && (
                <p style={{ color: 'var(--destructive)', fontSize: '0.8rem', marginTop: '4px', fontWeight: 600, fontFamily: 'Nunito, sans-serif' }}>
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label style={labelStyle}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }} size={18} />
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
              <label style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }} size={18} />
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

            {/* Confirm Password Field */}
            <div>
              <label style={labelStyle}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }} size={18} />
                <input
                  {...register('confirmPassword')}
                  type="password"
                  placeholder="••••••••"
                  className="input-base"
                  style={{ paddingLeft: '44px' }}
                />
              </div>
              {errors.confirmPassword && (
                <p style={{ color: 'var(--destructive)', fontSize: '0.8rem', marginTop: '4px', fontWeight: 600, fontFamily: 'Nunito, sans-serif' }}>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 mt-1 rounded" style={{ accentColor: 'var(--primary)', flexShrink: 0 }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', fontFamily: 'Nunito Sans, sans-serif', lineHeight: 1.5 }}>
                I agree to the Terms of Service and Privacy Policy
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="button-primary w-full h-12 text-base flex items-center justify-center gap-2"
              style={{ opacity: isLoading ? 0.7 : 1, marginTop: '8px' }}
            >
              {isLoading ? 'Creating account...' : 'Create Account'} <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div style={{ textAlign: 'center', margin: '20px 0', position: 'relative' }}>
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
              Already have an account?
            </span>
          </div>

          {/* Sign In Link */}
          <button
            onClick={onLogin}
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
            Sign In
          </button>
        </div>

        {/* Footer */}
        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '16px', fontFamily: 'Nunito Sans, sans-serif' }}>
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
