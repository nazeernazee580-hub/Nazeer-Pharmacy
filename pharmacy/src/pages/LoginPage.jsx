import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Pill, Receipt, Sparkles } from 'lucide-react';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('pharmacist@nazeerpharmacy.demo');
  const [password, setPassword] = useState('demo1234');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const from = location.state?.from
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/app';

  const validate = () => {
    const next = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) next.email = 'Email is required.';
    else if (!emailRegex.test(email.trim())) next.email = 'Enter a valid email address.';

    if (!password.trim()) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      login({ email, remember });
      setLoading(false);
      showToast('Welcome back to Nazeer Pharmacy!', 'success');
      navigate(from, { replace: true });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2">
      {/* Left: Form */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-14 max-w-xl w-full mx-auto">
        <BrandLogo to="/" showTagline />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="my-10 space-y-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Demo Auth — Any email &amp; password works
            </span>
            <h1 className="font-display font-bold text-3xl text-slate-900">
              Sign in to Nazeer Pharmacy
            </h1>
            <p className="text-sm text-slate-600 mt-1.5">
              Access the smart medicine catalogue, Rx verification, and instant GST billing.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              placeholder="you@pharmacy.com"
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              placeholder="Enter any password"
              required
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded accent-emerald-600"
                />
                <span>Remember me</span>
              </label>
              <span className="text-xs text-slate-400">Local session (no server)</span>
            </div>

            <Button type="submit" loading={loading} className="w-full" size="lg">
              {loading ? 'Signing in...' : 'Login to Dashboard'}
            </Button>
          </form>

          <p className="text-sm text-center text-slate-600">
            New to Nazeer Pharmacy?{' '}
            <Link to="/signup" className="font-semibold text-emerald-600 hover:underline">
              Create a Pharmacy Account
            </Link>
          </p>
        </motion.div>

        <p className="text-xs text-slate-400">
          Demo environment — no real credentials or patient data are transmitted.
        </p>
      </div>

      {/* Right: Animated Medical Illustration Panel */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-700 text-white p-12 flex-col justify-between">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-300/15 blur-3xl" />

        <div className="relative z-10 max-w-md space-y-3">
          <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
            Clinical Pharmacy Suite
          </span>
          <h2 className="font-display font-bold text-3xl leading-snug">
            Dispense accurately, bill in seconds, care effortlessly.
          </h2>
        </div>

        <div className="relative z-10 space-y-4 max-w-md my-8">
          {[
            {
              icon: Pill,
              title: '90+ Real Formulations & 28 Conditions',
              desc: 'Instant search across brand names, generic salts, and patient symptoms.',
              delay: 0,
            },
            {
              icon: ShieldCheck,
              title: 'Built-in Rx Safety Checks',
              desc: 'Schedule H/Rx items automatically prompt prescription verification before billing.',
              delay: 0.12,
            },
            {
              icon: Receipt,
              title: 'A4 Print-Ready GST Invoices',
              desc: 'Batch numbers, expiry dates, split 5%/12% GST, and order history out of the box.',
              delay: 0.24,
            },
          ].map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: card.delay, duration: 0.45 }}
              className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <card.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-bold text-sm">{card.title}</p>
                <p className="text-xs text-emerald-50/85 mt-0.5 leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="relative z-10 text-xs text-emerald-100/80">
          Nazeer Pharmacy · 100% Static Front-End Demo
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
