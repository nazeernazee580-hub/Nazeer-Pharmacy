import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Building2, Mail, Phone, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function SignupPage() {
  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    pharmacyName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (field, val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.pharmacyName.trim()) next.pharmacyName = 'Pharmacy / Clinic name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!emailRegex.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (!form.password.trim()) next.password = 'Password is required.';
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      signup(form);
      setLoading(false);
      showToast('Account created! Welcome to Nazeer Pharmacy.', 'success');
      navigate('/app', { replace: true });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2">
      {/* Left: Form */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-12 max-w-xl w-full mx-auto">
        <BrandLogo to="/" showTagline />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="my-8 space-y-5"
        >
          <div>
            <h1 className="font-display font-bold text-3xl text-slate-900">
              Register Your Pharmacy
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Set up your dummy pharmacist workspace in seconds.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Pharmacist Name"
                icon={User}
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                error={errors.name}
                placeholder="Dr. Aarav Mehta"
                required
              />
              <Input
                label="Pharmacy Name"
                icon={Building2}
                value={form.pharmacyName}
                onChange={(e) => update('pharmacyName', e.target.value)}
                error={errors.pharmacyName}
                placeholder="CareWell Medicos"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Email Address"
                type="email"
                icon={Mail}
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                error={errors.email}
                placeholder="aarav@carewell.in"
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                icon={Phone}
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                error={errors.phone}
                placeholder="+91 98765 43210"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                icon={Lock}
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                error={errors.password}
                placeholder="Create password"
                required
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="p-1 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
              />
              <Input
                label="Confirm Password"
                type={showPassword ? 'text' : 'password'}
                icon={Lock}
                value={form.confirmPassword}
                onChange={(e) => update('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
                placeholder="Repeat password"
                required
              />
            </div>

            <Button type="submit" loading={loading} className="w-full mt-2" size="lg">
              {loading ? 'Creating workspace...' : 'Create Account & Start Billing'}
            </Button>
          </form>

          <p className="text-sm text-center text-slate-600">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-emerald-600 hover:underline">
              Sign in here
            </Link>
          </p>
        </motion.div>

        <p className="text-xs text-slate-400">
          Dummy demo signup — session is saved locally in your browser.
        </p>
      </div>

      {/* Right: Animated Visual */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-teal-600 via-emerald-600 to-emerald-800 text-white p-12 flex-col justify-between">
        <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
        <div className="relative z-10 space-y-3 max-w-md">
          <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
            Built for Indian Pharmacies
          </span>
          <h2 className="font-display font-bold text-3xl leading-snug">
            Launch your digital dispensary counter in under 10 seconds.
          </h2>
        </div>

        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 bg-white text-slate-900 rounded-3xl p-6 shadow-2xl max-w-md space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Included in Workspace
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
              Ready
            </span>
          </div>
          <ul className="space-y-3 text-sm">
            {[
              'Smart search by brand, generic salt & symptom',
              'Multi-facet clinical filter drawer & sort controls',
              'Auto 5% / 12% GST calculation + HEALTH10 coupons',
              'A4 Print-ready invoice with batch & expiry tracking',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <p className="relative z-10 text-xs text-emerald-100/80">
          Nazeer Pharmacy · Clinical Demo Application
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
