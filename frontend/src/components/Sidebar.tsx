'use client';

import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  BookOpen,
  ClipboardList,
  DollarSign,
  GraduationCap,
  Globe,
  LayoutDashboard,
  Megaphone,
  Users,
  UserCircle,
  UsersRound,
  School,
  Calendar,
  FileBarChart,
  ShieldCheck,
  Receipt,
  Library,
  BookMarked,
  UserCog,
  CreditCard,
} from 'lucide-react';

import { useAuth, type UserRole } from '@/lib/auth';

type NavItem = {
  href: string;
  icon: typeof LayoutDashboard;
  key: string;
  /** Roles allowed to see this item. Empty = visible to all admin panel users. */
  roles?: UserRole[];
};

/**
 * Admin panel nav items with role-based visibility.
 * `roles` specifies which roles see this item. Must match backend API access.
 */
const adminNavItems: NavItem[] = [
  {
    href: '/admin',
    icon: LayoutDashboard,
    key: 'dashboard',
    roles: ['admin', 'super_admin', 'accountant', 'librarian'],
  },
  {
    href: '/admin/website',
    icon: Globe,
    key: 'website',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/users',
    icon: Users,
    key: 'users',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/sessions',
    icon: ClipboardList,
    key: 'sessions',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/classes',
    icon: BookOpen,
    key: 'classes',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/subjects',
    icon: BookMarked,
    key: 'subjects',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/teachers',
    icon: UserCog,
    key: 'teacherAssignment',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/routine',
    icon: Calendar,
    key: 'routine',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/exams',
    icon: ClipboardList,
    key: 'exams',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/fees',
    icon: DollarSign,
    key: 'fees',
    roles: ['admin', 'super_admin', 'accountant'],
  },
  {
    href: '/admin/students',
    icon: GraduationCap,
    key: 'students',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/attendance',
    icon: Users,
    key: 'attendance',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/notices',
    icon: Megaphone,
    key: 'notices',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/lesson-plans',
    icon: BookOpen,
    key: 'lessonPlans',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/id-cards',
    icon: CreditCard,
    key: 'idCards',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/result-cards',
    icon: FileBarChart,
    key: 'resultCards',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/exam-config',
    icon: ClipboardList,
    key: 'examConfig',
    roles: ['admin', 'super_admin'],
  },
  {
    href: '/admin/community',
    icon: Globe,
    key: 'community',
    roles: ['admin', 'super_admin', 'teacher', 'student', 'parent'],
  },
  {
    href: '/admin/reports',
    icon: FileBarChart,
    key: 'reports',
    roles: ['admin', 'super_admin', 'accountant'],
  },
];

type PortalItem = {
  href: string;
  icon: typeof UserCircle;
  label: string;
  roles: UserRole[];
};

const portalItems: PortalItem[] = [
  {
    href: '/teacher',
    icon: UserCircle,
    label: 'Teacher Portal',
    roles: ['teacher'],
  },
  {
    href: '/student',
    icon: School,
    label: 'Student Portal',
    roles: ['student'],
  },
  {
    href: '/parent',
    icon: UsersRound,
    label: 'Parents Portal',
    roles: ['parent'],
  },
  {
    href: '/accountant',
    icon: Receipt,
    label: 'Accountant Portal',
    roles: ['accountant'],
  },
  {
    href: '/librarian',
    icon: Library,
    label: 'Librarian Portal',
    roles: ['librarian'],
  },
  {
    href: '/super-admin',
    icon: ShieldCheck,
    label: 'Super Admin',
    roles: ['super_admin'],
  },
];

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Menu,
  X,
  Search,
  Moon,
  Sun,
  Bell,
  ChevronDown,
  CalendarDays,
  UserPlus,
  User,
  Settings,
  Bus,
  Send,
  SquareCheck,
  ChartColumnIncreasing,
  FileText,
  LayoutGrid,
} from 'lucide-react';
import { Year, useDashboard } from './adminData';
import './command.css';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [year, setYear] = useState('');
  return (
    <Year.Provider value={year}>
      <Frame chooseYear={setYear}>{children}</Frame>
    </Year.Provider>
  );
}
function Frame({
  children,
  chooseYear,
}: {
  children: React.ReactNode;
  chooseYear: (id: string) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useParams<{ locale: string }>();
  const t = useTranslations('nav');
  const { user, roles, hasRole, logout } = useAuth();
  const admin = hasRole('admin', 'super_admin');
  const { data } = useDashboard();
  const label = (en: string, bn: string) => (locale === 'bn' ? bn : en);
  const [mobile, setMobile] = useState(false),
    [expanded, setExpanded] = useState(''),
    [popup, setPopup] = useState(''),
    [dark, setDark] = useState(false),
    [search, setSearch] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const toggle = (k: string) => setPopup(popup === k ? '' : k);
  useEffect(() => {
    setDark(localStorage.getItem('admin-theme') === 'dark');
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.current?.focus();
        setPopup('search');
      }
      if (e.key === 'Escape') {
        setPopup('');
        setMobile(false);
        input.current?.blur();
      }
    }
    function outside(e: PointerEvent) {
      if (!(e.target as HTMLElement).closest('.cc-pop')) setPopup('');
    }
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);
  useEffect(() => {
    setMobile(false);
    setPopup('');
    setSearch('');
  }, [pathname]);
  const accessible = adminNavItems.filter(
    (item) => !item.roles || item.roles.some((r) => roles.includes(r)),
  );
  const portals = portalItems.filter((item) =>
    item.roles.some((r) => roles.includes(r)),
  );
  const groups: [string, typeof User, string, string, string[]][] = [
    ['dashboard', LayoutGrid, 'Dashboard', 'ড্যাশবোর্ড', ['dashboard']],
    ['website', Globe, 'Website CMS', 'ওয়েবসাইট', ['website']],
    ['admit', UserPlus, 'Admissions', 'ভর্তি', ['admit']],
    [
      'students',
      Users,
      'Student Management',
      'শিক্ষার্থী ব্যবস্থাপনা',
      ['students'],
    ],
    [
      'teachers',
      User,
      'Teachers & Staff',
      'শিক্ষক ও কর্মচারী',
      ['teacherAssignment', 'users'],
    ],
    [
      'classes',
      BookOpen,
      'Classes & Subjects',
      'শ্রেণি ও বিষয়',
      ['classes', 'subjects', 'lessonPlans'],
    ],
    ['routine', Calendar, 'Timetable', 'সময়সূচি', ['routine']],
    ['attendance', SquareCheck, 'Attendance', 'উপস্থিতি', ['attendance']],
    [
      'exams',
      ClipboardList,
      'Exams & Results',
      'পরীক্ষা ও ফলাফল',
      ['exams', 'examConfig', 'resultCards'],
    ],
    ['fees', Receipt, 'Finance & Fees', 'অর্থ ও ফি', ['fees']],
    ['library', BookOpen, 'Library', 'গ্রন্থাগার', []],
    ['transport', Bus, 'Transport', 'পরিবহন', []],
    [
      'documents',
      FileText,
      'Documents & Certificates',
      'নথি ও সনদ',
      ['idCards', 'resultCards'],
    ],
    [
      'communications',
      Send,
      'Communications',
      'যোগাযোগ',
      ['notices', 'community'],
    ],
    [
      'reports',
      ChartColumnIncreasing,
      'Reports & Analytics',
      'রিপোর্ট ও বিশ্লেষণ',
      ['reports'],
    ],
    ['settings', Settings, 'Settings', 'সেটিংস', ['sessions', 'profile']],
  ];
  const links = [
    ...accessible.map((a) => ({ key: a.key, name: t(a.key), href: a.href })),
    {
      key: 'profile',
      name: label('Profile', 'প্রোফাইল'),
      href: '/admin/profile',
    },
    ...(admin
      ? [
          {
            key: 'admit',
            name: label('Student Admission', 'শিক্ষার্থী ভর্তি'),
            href: '/admin/students?admit=1',
          },
        ]
      : []),
  ];
  const path = pathname.slice(locale.length + 1);
  const go = (route: string) => '/' + locale + route;
  const matches = links.filter((a) =>
    [
      a.name,
      a.href,
      ...groups.filter((g) => g[4].includes(a.key)).map((g) => g[2]),
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const notifications = data?.recent_notices || [];
  const role = admin ? label('Administrator', 'প্রশাসক') : user?.name;
  const library = data?.library;
  return (
    <div className={'cc-shell' + (dark ? ' cc-night' : '')}>
      {mobile && (
        <button
          className="cc-shade"
          aria-label="Close navigation"
          onClick={() => setMobile(false)}
        />
      )}
      <aside className={'cc-side' + (mobile ? ' cc-open' : '')}>
        <div className="cc-brand">
          <GraduationCap />
          <div>
            Resilient SMS<small>Resilient Solutions</small>
          </div>
          <button onClick={() => setMobile(false)} aria-label="Close menu">
            <X />
          </button>
        </div>
        <nav>
          {groups.map(([key, Icon, en, bn, keys]) => {
            const children = keys.flatMap((k) =>
              links.filter((a) => a.key === k),
            );
            if (
              !children.length &&
              !(admin && ['transport', 'library'].includes(key))
            )
              return null;
            const active = children.some(
              (a) =>
                a.href === path &&
                !(key === 'documents' && a.key === 'resultCards'),
            );
            const text = label(en, bn);
            const body = (
              <>
                <Icon />
                <span>{text}</span>
              </>
            );
            if (['dashboard', 'routine'].includes(key))
              return (
                <Link
                  key={key}
                  className={active ? 'active' : ''}
                  href={go(children[0].href)}
                >
                  {body}
                </Link>
              );
            return (
              <div
                key={key}
                className={key === 'settings' ? 'cc-settings' : ''}
              >
                <button
                  className={active ? 'active' : ''}
                  aria-expanded={expanded === key}
                  onClick={() => setExpanded(expanded === key ? '' : key)}
                >
                  {body}
                  <ChevronDown />
                </button>
                {expanded === key && (
                  <div className="cc-sub">
                    {children.map((a) => (
                      <Link
                        key={a.key}
                        href={go(a.href)}
                        onClick={() => setMobile(false)}
                      >
                        {a.name}
                      </Link>
                    ))}
                    {key === 'library' && (
                      <p>
                        {library
                          ? label(
                              library.titles +
                                ' titles · ' +
                                library.available +
                                ' of ' +
                                library.copies +
                                ' copies available',
                              library.titles +
                                'টি বই · ' +
                                library.available +
                                'টি কপি উপলব্ধ',
                            )
                          : label(
                              'Library not configured',
                              'গ্রন্থাগার চালু নেই',
                            )}
                      </p>
                    )}
                    {key === 'transport' && (
                      <p>
                        {label(
                          'Transport is not configured for this school.',
                          'পরিবহন সুবিধা চালু নেই।',
                        )}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {portals.map((a) => (
            <Link key={a.href} href={go(a.href)}>
              <a.icon />
              {a.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="cc-body">
        <header className="cc-bar">
          <button
            className="cc-menu"
            aria-label="Open navigation"
            onClick={() => setMobile(true)}
          >
            <Menu />
          </button>
          <div className="cc-crumb">
            {label('Admin', 'প্রশাসন')} <span>/</span>{' '}
            <b>{links.find((a) => a.href === path)?.name || t('dashboard')}</b>
          </div>
          <div className="cc-pop cc-search">
            <Search />
            <input
              ref={input}
              value={search}
              placeholder={label('Search anything…', 'খুঁজুন…')}
              onFocus={() => setPopup('search')}
              onClick={() => setPopup('search')}
              onChange={(e) => {
                setSearch(e.target.value);
                setPopup('search');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && matches.length) {
                  router.push(go(matches[0].href));
                  setPopup('');
                  input.current?.blur();
                }
              }}
            />
            <kbd>⌘ K</kbd>
            {popup === 'search' && (
              <div className="cc-dropdown">
                {matches.map((a) => (
                  <Link
                    key={a.key}
                    href={go(a.href)}
                    onClick={() => setPopup('')}
                  >
                    {a.name}
                  </Link>
                ))}
                {!matches.length && (
                  <p>{label('No matching pages', 'কোনো পৃষ্ঠা নেই')}</p>
                )}
              </div>
            )}
          </div>
          <div className="cc-pop cc-year">
            <button onClick={() => toggle('year')} aria-label="Academic year">
              <CalendarDays />
              <span>
                {label('Academic Year', 'শিক্ষাবর্ষ')}{' '}
                {
                  data?.sessions.find((s) => s.id === Number(data.session_id))
                    ?.name
                }
              </span>
              <ChevronDown />
            </button>
            {popup === 'year' && (
              <div className="cc-dropdown">
                <small>
                  {label(
                    'Finance overview · Session',
                    'আর্থিক সারাংশ · শিক্ষাবর্ষ',
                  )}
                </small>
                {data?.sessions.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      chooseYear(String(s.id));
                      setPopup('');
                    }}
                  >
                    {s.name} {s.is_current ? '✓' : ''}
                  </button>
                ))}
                {admin && (
                  <Link href={go('/admin/sessions')}>{t('sessions')}</Link>
                )}
              </div>
            )}
          </div>
          <div className="cc-lang">
            {['bn', 'en'].map((l) => (
              <Link
                key={l}
                className={locale === l ? 'active' : ''}
                href={'/' + l + path}
              >
                {l === 'bn' ? 'বাংলা' : 'EN'}
              </Link>
            ))}
          </div>
          <button
            className="cc-theme"
            aria-label="Toggle dark mode"
            aria-pressed={dark}
            onClick={() => {
              localStorage.setItem('admin-theme', dark ? 'light' : 'dark');
              setDark(!dark);
            }}
          >
            <Sun />
            <Moon />
          </button>
          <div className="cc-pop cc-bell">
            <button
              aria-label="Notifications"
              onClick={() => toggle('notices')}
            >
              <Bell />
              {notifications.length > 0 && <i />}
            </button>
            {popup === 'notices' && (
              <div className="cc-dropdown">
                {notifications.map((n) => (
                  <p key={n.id}>{(locale === 'bn' && n.title_bn) || n.title}</p>
                ))}
                {!notifications.length && (
                  <p>{label('No recent notices', 'নোটিশ নেই')}</p>
                )}
                {admin && (
                  <Link href={go('/admin/notices')}>{t('notices')}</Link>
                )}
              </div>
            )}
          </div>
          <div className="cc-pop cc-user">
            <button onClick={() => toggle('profile')} aria-label="Account menu">
              <User />
              <span>{role}</span>
              <ChevronDown />
            </button>
            {popup === 'profile' && (
              <div className="cc-dropdown">
                <p>
                  {user?.name}
                  <br />
                  {user?.institution?.name}
                </p>
                <Link href={go('/admin/profile')}>
                  {label('Profile', 'প্রোফাইল')}
                </Link>
                <button onClick={logout}>{label('Log out', 'লগ আউট')}</button>
              </div>
            )}
          </div>
        </header>
        <main className="cc-main">{children}</main>
      </div>
    </div>
  );
}
