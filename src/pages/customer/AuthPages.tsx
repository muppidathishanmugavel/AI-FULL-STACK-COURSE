import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, KeyRound, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Badge, Button, Card, DemoModeNotice, Input } from '../../components/common/UIPrimitives';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { useAuthStore } from '../../store/authStore';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  demoCode: z.string().min(4, 'Enter any 4+ character demo passphrase'),
});

const registerSchema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid 10-digit mobile number'),
  demoCode: z.string().min(4, 'Enter any 4+ character demo passphrase'),
});

export function CustomerLoginPage() {
  const navigate = useNavigate();
  const loginCustomerDemo = useAuthStore((s) => s.loginCustomerDemo);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const fillDemo = () => {
    setValue('email', 'customer@haptechdigital.in');
    setValue('demoCode', 'demo1234');
  };

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    loginCustomerDemo(data.email);
    navigate('/my-account');
  };

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-md px-4 py-12">
        <Card className="p-6 sm:p-8 space-y-5">
          <div className="text-center">
            <Badge variant="primary">Customer Demo Access</Badge>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033]">
              Welcome Back
            </h1>
            <p className="mt-1 text-xs text-[#64748B]">
              Sign in to view your demo orders and digital library.
            </p>
          </div>

          <DemoModeNotice description="Authentication is simulated in Phase 1. No real passwords are stored or verified against a backend." />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="customer@haptechdigital.in"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Demo Passphrase"
              type="password"
              placeholder="Any 4+ chars (e.g. demo1234)"
              error={errors.demoCode?.message}
              {...register('demoCode')}
            />

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={fillDemo}
                className="font-semibold text-[#5B45E8] hover:underline cursor-pointer"
              >
                Fill Demo Credentials
              </button>
              <Link to="/forgot-password" className="text-[#64748B] hover:text-[#5B45E8]">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Sign In (Demo)
            </Button>
          </form>

          <p className="text-center text-xs text-[#64748B]">
            New to HAPTECH DIGITAL?{' '}
            <Link to="/register" className="font-semibold text-[#5B45E8] hover:underline">
              Create Demo Account
            </Link>
          </p>
        </Card>
      </div>
    </CustomerLayout>
  );
}

export function CustomerRegisterPage() {
  const navigate = useNavigate();
  const registerCustomerDemo = useAuthStore((s) => s.registerCustomerDemo);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: z.infer<typeof registerSchema>) => {
    registerCustomerDemo(data.name, data.email, data.phone);
    navigate('/my-account');
  };

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-md px-4 py-12">
        <Card className="p-6 sm:p-8 space-y-5">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#5B45E8]/10 text-[#5B45E8]">
              <UserPlus className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#172033]">
              Create Demo Account
            </h1>
            <p className="mt-1 text-xs text-[#64748B]">
              Simulated registration for Phase 1 frontend preview.
            </p>
          </div>

          <DemoModeNotice description="Registration creates a local browser demo session only. Real user accounts will be added in Phase 2." />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="e.g., Divya Krishnan"
              error={errors.name?.message}
              {...register('name')}
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.in"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Mobile Number"
              placeholder="+91 98400 12345"
              error={errors.phone?.message}
              {...register('phone')}
            />
            <Input
              label="Demo Passphrase"
              type="password"
              placeholder="Min 4 characters"
              error={errors.demoCode?.message}
              {...register('demoCode')}
            />
            <Button type="submit" size="lg" className="w-full">
              Create Demo Account
            </Button>
          </form>

          <p className="text-center text-xs text-[#64748B]">
            Already have a demo account?{' '}
            <Link to="/login" className="font-semibold text-[#5B45E8] hover:underline">
              Sign In
            </Link>
          </p>
        </Card>
      </div>
    </CustomerLayout>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <CustomerLayout>
      <div className="mx-auto max-w-md px-4 py-12">
        <Card className="p-6 sm:p-8 space-y-5">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#5B45E8]/10 text-[#5B45E8]">
              <KeyRound className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#172033]">
              Reset Password (Demo)
            </h1>
            <p className="mt-1 text-xs text-[#64748B]">
              Simulated password reset UI for Phase 1.
            </p>
          </div>

          {sent ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm text-emerald-700 space-y-2">
              <CheckCircle2 className="mx-auto h-6 w-6" />
              <p className="font-semibold">Demo Reset Simulation Complete</p>
              <p className="text-xs">
                No email was sent in Phase 1. You can sign in directly using any demo passphrase.
              </p>
              <Link to="/login" className="inline-block pt-2">
                <Button size="sm">Return to Login</Button>
              </Link>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
              className="space-y-4"
            >
              <Input
                label="Registered Email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@haptechdigital.in"
              />
              <Button type="submit" size="lg" className="w-full">
                Simulate Reset Link
              </Button>
              <div className="text-center">
                <Link to="/login" className="text-xs font-semibold text-[#5B45E8] hover:underline">
                  ← Back to Login
                </Link>
              </div>
            </form>
          )}
        </Card>
      </div>
    </CustomerLayout>
  );
}
