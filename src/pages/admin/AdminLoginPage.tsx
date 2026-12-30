import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Badge, Button, Card, DemoModeNotice, Input } from '../../components/common/UIPrimitives';
import { useAuthStore } from '../../store/authStore';

const adminLoginSchema = z.object({
  email: z.string().email('Enter a valid admin email'),
  demoPasscode: z.string().min(4, 'Enter any 4+ character demo passcode'),
});

export function AdminLoginPage() {
  const navigate = useNavigate();
  const loginAdminDemo = useAuthStore((s) => s.loginAdminDemo);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.infer<typeof adminLoginSchema>>({
    resolver: zodResolver(adminLoginSchema),
  });

  const fillDemoAdmin = () => {
    setValue('email', 'admin@haptechdigital.in');
    setValue('demoPasscode', 'admin-demo');
  };

  const onSubmit = (data: z.infer<typeof adminLoginSchema>) => {
    loginAdminDemo(data.email);
    navigate('/admin');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F9FC] px-4 py-12">
      <div className="mb-6">
        <BrandLogo to="/" />
      </div>

      <Card className="w-full max-w-md p-6 sm:p-8 space-y-5">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5B45E8]/10 text-[#5B45E8]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <Badge variant="amber" className="mt-3">
            Admin Demo Portal
          </Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#172033]">
            Seller Dashboard Login
          </h1>
          <p className="mt-1 text-xs text-[#64748B]">
            Private single-seller workspace for HAPTECH DIGITAL.
          </p>
        </div>

        <DemoModeNotice
          title="Phase 1 Demo Authentication"
          description="Frontend-only demo access for evaluation. Never rely on client-side checks for production security; server-side auth will be implemented in Phase 2."
        />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Admin Email"
            type="email"
            placeholder="admin@haptechdigital.in"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Demo Passcode"
            type="password"
            placeholder="Any 4+ chars (e.g. admin-demo)"
            error={errors.demoPasscode?.message}
            {...register('demoPasscode')}
          />

          <button
            type="button"
            onClick={fillDemoAdmin}
            className="text-xs font-semibold text-[#5B45E8] hover:underline cursor-pointer"
          >
            Fill Demo Admin Credentials
          </button>

          <Button type="submit" size="lg" className="w-full">
            Enter Admin Dashboard (Demo)
          </Button>
        </form>

        <div className="border-t border-slate-100 pt-4 text-center">
          <Link to="/" className="text-xs font-semibold text-[#64748B] hover:text-[#5B45E8]">
            ← Return to Customer Storefront
          </Link>
        </div>
      </Card>
    </div>
  );
}
