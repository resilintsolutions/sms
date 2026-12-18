'use client';

import { useTranslations } from 'next-intl';
import { useAuth } from '@/lib/auth';
import { AdminShell } from './Sidebar';
import { ShieldAlert } from 'lucide-react';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations('common');
  const tAccess = useTranslations('accessDenied');
  const { loading, hasRole, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">{t('loading')}</p>
      </div>
    );
  }

  // Role check: admin, super_admin, accountant, or librarian can access admin portal
  if (!hasRole('admin', 'super_admin', 'accountant', 'librarian')) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <ShieldAlert className="mx-auto h-16 w-16 text-red-400" />
          <h2 className="mt-4 text-xl font-bold text-slate-800">
            {tAccess('title')}
          </h2>
          <p className="mt-2 text-sm text-slate-500">{tAccess('message')}</p>
          <p className="mt-1 text-xs text-slate-400">
            {tAccess('requiredRole')}
          </p>
          <button
            type="button"
            onClick={() => {
              logout();
            }}
            className="btn btn-primary mt-6"
          >
            {tAccess('backToLogin')}
          </button>
        </div>
      </div>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
