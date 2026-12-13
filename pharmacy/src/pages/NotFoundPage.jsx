import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { BrandLogo } from '../components/ui/BrandLogo';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center space-y-5">
      <BrandLogo to="/" />
      <div className="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
        <Pill className="w-10 h-10" />
      </div>
      <div className="space-y-2 max-w-md">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">Error 404</p>
        <h1 className="font-display font-extrabold text-3xl text-slate-900">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600">
          The pharmacy route you tried to visit does not exist or may have moved.
        </p>
      </div>
      <div className="flex gap-3">
        <Link to="/">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4" /> Home
          </Button>
        </Link>
        <Link to="/app">
          <Button>Open Medicine Catalogue</Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
