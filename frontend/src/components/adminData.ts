import { createContext, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
export type DashboardData = {
  today: string;
  sessions: { id: number; name: string; is_current: boolean }[];
  session_id: number | string | null;
  session_collected: number;
  session_due: number;
  session_pending: number;
  library?: { titles: number; copies: number; available: number } | null;
  total_students: number;
  students_present_today: number;
  students_absent_today: number;
  students_late_today: number;
  total_teachers: number;
  total_employees: number;
  total_classes: number;
  total_due_amount: number;
  collected_this_month: number;
  pending_invoices: number;
  attendance_rate: number;
  recent_notices: {
    id: number;
    title: string;
    title_bn?: string;
    audience?: string;
    published_at: string;
  }[];
  upcoming_exams: {
    id: number;
    name: string;
    start_date: string;
    end_date: string;
  }[];
};

export const Year = createContext('');
export function useDashboard() {
  const year = useContext(Year);
  const { user } = useAuth();
  return useQuery({
    queryKey: ['dashboard', user?.id, year],
    queryFn: async () => {
      const result = await api<DashboardData>(
        '/dashboard' + (year ? '?session=' + encodeURIComponent(year) : ''),
      );
      if (!result.success || !result.data)
        throw Error(result.message || 'Dashboard unavailable');
      return result.data;
    },
    staleTime: 30000,
  });
}
