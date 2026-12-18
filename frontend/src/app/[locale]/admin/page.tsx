'use client';
import { useState, useRef, useContext, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { useDashboard, Year } from '@/components/adminData';
import StaffDashboard from '@/components/StaffDashboard';
import {
  Layers,
  Download,
  GraduationCap,
  Users,
  BookOpen,
  CalendarCheck,
  createLucideIcon,
  TriangleAlert,
  FileText,
  Calendar,
  ChevronDown,
  ChevronRight,
  CalendarDays,
  UserX,
  Clock,
  Info,
  Zap,
  LayoutGrid,
  UserPlus,
  ClipboardList,
  Megaphone,
  ChartNoAxesColumnIncreasing,
  Award,
  ChartColumn,
  ArrowRight,
  Sparkles,
  Mail,
  Pencil,
  FileSearch,
  Send,
  X,
  LucideIcon,
} from 'lucide-react';

const Coins = createLucideIcon('StackedCoins', [
  ['ellipse', { cx: '15', cy: '5', rx: '6.5', ry: '3', key: 'top' }],
  ['path', { d: 'M8.5 5v4 M21.5 5v11c0 1.6-2.9 3-6.5 3 M21.5 10c0 1.6-2.9 3-6.5 3', key: 'stack' }],
  ['ellipse', { cx: '8', cy: '14', rx: '6', ry: '3', key: 'front' }],
  ['path', { d: 'M2 14v5c0 4 12 4 12 0v-5', key: 'edge' }],
]);
export default function Dashboard() {
  const { hasRole } = useAuth();
  return hasRole('admin', 'super_admin') ? <Command /> : <StaffDashboard />;
}
function Command() {
  const { locale } = useParams<{ locale: string }>();
  const bn = locale === 'bn';
  const t = (en: string, bd: string) => (bn ? bd : en);
  const base = '/' + locale + '/admin/';
  const { data: d, isError, refetch } = useDashboard();
  const year = useContext(Year);
  const [session, setSession] = useState(!!year),
    [actions, setActions] = useState(false),
    [prompt, setPrompt] = useState(''),
    [response, setResponse] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    setSession(!!year);
  }, [year]);
  if (!d)
    return (
      <div className="grid min-h-[50vh] place-items-center">
        {isError ? (
          <button className="btn btn-primary" onClick={() => refetch()}>
            {t('Retry dashboard', 'আবার চেষ্টা করুন')}
          </button>
        ) : (
          <Layers className="animate-pulse text-violet-600" />
        )}
      </div>
    );
  const money = (n: number) =>
    '৳' + Number(n).toLocaleString(bn ? 'bn-BD' : 'en-US');
  const date = (s: string, weekday = false) =>
    new Date(s).toLocaleDateString(bn ? 'bn-BD' : 'en-GB', {
      timeZone: 'Asia/Dhaka',
      weekday: weekday ? 'long' : undefined,
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  const collected = session ? d.session_collected : d.collected_this_month;
  const due = session ? d.session_due : d.total_due_amount;
  const pending = session ? d.session_pending : d.pending_invoices;
  const marked =
    d.students_present_today + d.students_late_today + d.students_absent_today;
  const rate = d.attendance_rate + '%';
  const alerts = t('pending invoices', 'বকেয়া চালান');
  const attendanceNote = marked
    ? t(
        marked + ' attendance entries today',
        'আজ ' + marked + 'টি উপস্থিতি রেকর্ড',
      )
    : t('Attendance not recorded today', 'আজ উপস্থিতি নেওয়া হয়নি');
  const metrics: [LucideIcon, string, number | string, string, string][] = [
    [
      GraduationCap,
      t('Active Students', 'সক্রিয় শিক্ষার্থী'),
      d.total_students,
      'violet',
      'students',
    ],
    [Users, t('Teacher', 'শিক্ষক'), d.total_teachers, 'green', 'teachers'],
    [BookOpen, t('Classes', 'শ্রেণি'), d.total_classes, 'green', 'classes'],
    [
      CalendarCheck,
      t('Monthly Attendance', 'মাসিক উপস্থিতি'),
      rate,
      'violet',
      'attendance',
    ],
    [
      Coins,
      t('Monthly Collections', 'মাসিক আদায়'),
      money(d.collected_this_month),
      'orange',
      'fees',
    ],
  ];
  const counts: [LucideIcon, string, number, string][] = [
    [Users, t('Present', 'উপস্থিত'), d.students_present_today, 'green'],
    [UserX, t('Absent', 'অনুপস্থিত'), d.students_absent_today, 'red'],
    [Clock, t('Late', 'বিলম্ব'), d.students_late_today, 'orange'],
  ];
  const quick: [LucideIcon, string, string, string][] = [
    [
      UserPlus,
      t('Student Admission', 'শিক্ষার্থী ভর্তি'),
      'students?admit=1',
      'violet',
    ],
    [
      CalendarCheck,
      t('Mark Attendance', 'উপস্থিতি নিন'),
      'attendance',
      'green',
    ],
    [Coins, t('Fees Management', 'ফি ব্যবস্থাপনা'), 'fees', 'orange'],
    [
      ClipboardList,
      t('Exam Management', 'পরীক্ষা ব্যবস্থাপনা'),
      'exams',
      'violet',
    ],
    [Megaphone, t('Notices', 'নোটিশ'), 'notices', 'red'],
    [
      ChartNoAxesColumnIncreasing,
      t('Results', 'ফলাফল'),
      'result-cards',
      'blue',
    ],
    [Award, t('Certificates', 'সনদপত্র'), 'id-cards', 'green'],
    [ChartColumn, t('Reports', 'রিপোর্ট'), 'reports', 'gray'],
  ];
  const attendance = t(
    'Monthly attendance: ' + rate + '. ' + attendanceNote + '.',
    'মাসিক উপস্থিতি ' + rate + '। ' + attendanceNote + '।',
  );
  const finance = t(
    money(d.collected_this_month) +
      ' collected this month. ' +
      money(d.total_due_amount) +
      ' outstanding across ' +
      d.pending_invoices +
      ' invoices.',
    money(d.collected_this_month) +
      ' আদায় হয়েছে। ' +
      d.pending_invoices +
      'টি চালানে বকেয়া ' +
      money(d.total_due_amount) +
      '।',
  );
  const suggestions: [LucideIcon, string, string][] = [
    [
      ChartNoAxesColumnIncreasing,
      t('Summarize school performance', 'স্কুলের সারসংক্ষেপ'),
      t(
        d.total_students +
          ' active students in ' +
          d.total_classes +
          ' classes. ',
        d.total_classes +
          'টি শ্রেণিতে ' +
          d.total_students +
          ' জন শিক্ষার্থী। ',
      ) +
        attendance +
        ' ' +
        finance,
    ],
    [
      Mail,
      t('Draft fee reminder', 'ফি প্রদানের খসড়া'),
      t(
        'Dear guardian, please review the outstanding balance in your parent portal and settle any pending fees with the school office. If you have already paid, please disregard this reminder. Thank you.',
        'প্রিয় অভিভাবক, প্যারেন্ট পোর্টালে বকেয়া ফি দেখে স্কুল অফিসে পরিশোধ করুন। ইতিমধ্যে পরিশোধ করে থাকলে এই বার্তাটি উপেক্ষা করুন। ধন্যবাদ।',
      ),
    ],
    [
      Users,
      t('Analyze attendance', 'উপস্থিতি বিশ্লেষণ'),
      attendance + ' ' + counts.map((c) => c[1] + ' ' + c[2]).join(' · '),
    ],
    [
      Pencil,
      t('Generate a notice', 'নোটিশের খসড়া'),
      t(
        'Notice to students and guardians — Please review the latest school notices and timetable before your next class. Contact the school office with any questions.',
        'শিক্ষার্থী ও অভিভাবকদের অবগতির জন্য জানানো যাচ্ছে যে পরবর্তী ক্লাসের আগে সর্বশেষ নোটিশ ও সময়সূচি দেখে নিন। প্রয়োজনে স্কুল অফিসে যোগাযোগ করুন।',
      ),
    ],
    [
      FileSearch,
      t('Process a document', 'নথি প্রক্রিয়াকরণ'),
      t(
        'Document extraction is unavailable in this preview. Open Results to work with school records.',
        'এই প্রিভিউতে নথি থেকে তথ্য সংগ্রহ করা যায় না। রেকর্ড দেখতে ফলাফলে যান।',
      ),
    ],
  ];
  function show(text: string) {
    setResponse(text);
    dialog.current?.showModal();
  }
  function exportReport() {
    if (!d) return;
    const rows = [
      ['Report date', d.today],
      ['Active students', d.total_students],
      ['Teachers', d.total_teachers],
      ['Staff', d.total_employees],
      ['Classes', d.total_classes],
      ['Monthly attendance %', d.attendance_rate],
      ...counts.map((c) => [c[1], c[2]]),
      ['Monthly collections BDT', d.collected_this_month],
      ['Total outstanding BDT', d.total_due_amount],
      ['Pending invoices', d.pending_invoices],
      ['Session ID', d.session_id],
      ['Session collections BDT', d.session_collected],
      ['Session outstanding BDT', d.session_due],
    ];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(
      new Blob(['\uFEFF' + rows.map((r) => r.join(',')).join('\r\n')], {
        type: 'text/csv;charset=utf-8',
      }),
    );
    a.download = 'school-report-' + d.today + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  const exams = (today = false) => {
    const list = d.upcoming_exams.filter(
      (e) => !today || e.start_date.slice(0, 10) === d.today,
    );
    return list.length ? (
      list.map((e) => (
        <Link key={e.id} href={base + 'exams'} className="cc-row">
          <CalendarDays />
          <div>
            <strong>{e.name}</strong>
            <small>{date(e.start_date)}</small>
          </div>
        </Link>
      ))
    ) : (
      <div className="cc-empty">
        <CalendarDays />
        {today
          ? t('No upcoming exams', 'আজ কোনো পরীক্ষা নেই')
          : t('No upcoming exams scheduled', 'কোনো আসন্ন পরীক্ষা নেই')}
      </div>
    );
  };
  return (
    <div className="cc-dashboard">
      <div className="cc-heading">
        <div>
          <h1>
            <Layers />
            {t('School Command Center', 'স্কুল পরিচালনা কেন্দ্র')}
          </h1>
          <p>
            {t(
              'A unified operations hub to monitor, manage and run your school efficiently.',
              'এক জায়গা থেকে আপনার স্কুলের কার্যক্রম দেখুন ও পরিচালনা করুন।',
            )}
          </p>
        </div>
        <span>
          <Calendar />
          {date(d.today, true)}
        </span>
        <button className="cc-primary" onClick={exportReport}>
          <Download />
          {t('Export report', 'রিপোর্ট ডাউনলোড')}
        </button>
      </div>
      <div className="cc-metrics">
        {metrics.map(([Icon, name, value, color, path], i) => (
          <Link href={base + path} className="cc-panel" key={path}>
            <div className={'cc-tint ' + color}>
              <Icon />
            </div>
            <div>
              <strong>{name}</strong>
              <b>{value}</b>
              {i === 1 && (
                <small>
                  {d.total_employees} {t('total staff', 'মোট কর্মী')}
                </small>
              )}
            </div>
          </Link>
        ))}
      </div>
      <div className="cc-alert">
        <h2>
          <TriangleAlert />
          {t('Needs attention', 'মনোযোগ প্রয়োজন')}
        </h2>
        <Link href={base + 'fees'}>
          <FileText />
          <span>
            <b>{d.pending_invoices}</b> {alerts}
          </span>
        </Link>
        <Link href={base + 'fees'}>
          <Coins />
          <span>
            <b>{money(d.total_due_amount)}</b> {t('outstanding', 'বকেয়া')}
          </span>
        </Link>
        <Link href={base + 'attendance'}>
          <Calendar />
          {attendanceNote}
        </Link>
        <div
          className="cc-pop"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setActions(false);
          }}
        >
          <button
            className="cc-primary"
            aria-expanded={actions}
            onClick={() => setActions(!actions)}
          >
            {t('Take action', 'পদক্ষেপ নিন')}
            <ChevronDown />
          </button>
          {actions && (
            <div className="cc-dropdown">
              {quick.slice(1, 3).map((a) => (
                <Link key={a[2]} href={base + a[2]}>
                  {a[1]}
                </Link>
              ))}
              <button
                onClick={() => {
                  setActions(false);
                  show(suggestions[1][2]);
                }}
              >
                {suggestions[1][1]}
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="cc-grid">
        <section className="cc-panel cc-attend">
          <h2>
            <CalendarCheck />
            {t('Attendance Overview', 'উপস্থিতির সারাংশ')}
            <small>{t("Today's Attendance", 'আজকের উপস্থিতি')}</small>
          </h2>
          <div className="cc-att-body">
            <div className="cc-ring">
              <svg viewBox="0 0 100 100" aria-hidden="true" fill="none">
                <circle cx="50" cy="50" r="45" stroke="var(--track)" />
                {d.attendance_rate > 0 && <circle cx="50" cy="50" r="45" pathLength="100"
                  transform="rotate(-90 50 50)" stroke="#00ae6c" strokeLinecap="round"
                  strokeDasharray={d.attendance_rate + ' 100'} />}
              </svg>
              <div>
                <b>{rate}</b>
                {t('Monthly attendance', 'মাসিক উপস্থিতি')}
              </div>
            </div>
            <div className="cc-counts">
              {counts.map(([Icon, title, n, color]) => (
                <div className={'cc-tint ' + color} key={title}>
                  <Icon />
                  <b>{n}</b>
                  {title}
                </div>
              ))}
              <Link href={base + 'attendance'}>
                <Info />
                {marked
                  ? attendanceNote
                  : t(
                      'No attendance recorded today.',
                      'আজ উপস্থিতি নেওয়া হয়নি।',
                    )}
              </Link>
            </div>
          </div>
        </section>
        <section className="cc-panel cc-money">
          <h2>
            <Coins />
            {t('Financial Overview', 'আর্থিক সারাংশ')}
            <span>
              {[false, true].map((v) => (
                <button
                  key={String(v)}
                  className={session === v ? 'active' : ''}
                  onClick={() => setSession(v)}
                >
                  {v ? t('Session', 'শিক্ষাবর্ষ') : t('Month', 'মাস')}
                </button>
              ))}
            </span>
          </h2>
          {[collected, due].map((amount, i) => (
            <div key={i} className={'cc-barline ' + (i ? 'red' : 'green')}>
              <strong>
                {i
                  ? t('Outstanding Amount', 'বকেয়া পরিমাণ')
                  : session
                    ? t('Session Collections', 'শিক্ষাবর্ষের আদায়')
                    : t('Monthly Collections', 'মাসিক আদায়')}
                <b>{money(amount)}</b>
              </strong>
              <div>
                <div
                  style={{
                    width: (100 * amount) / Math.max(1, collected + due) + '%',
                  }}
                />
              </div>
            </div>
          ))}
          <Link className="cc-tint red" href={base + 'fees'}>
            <FileText />
            {pending} {alerts}
            <ChevronRight />
          </Link>
        </section>
        <section className="cc-panel cc-actions">
          <h2>
            <Zap />
            {t('Quick Actions', 'দ্রুত কার্যক্রম')}
            <LayoutGrid />
          </h2>
          <div>
            {quick.map(([Icon, name, path, color]) => (
              <Link
                href={base + path}
                key={path}
                className={'cc-tint ' + color}
              >
                <Icon />
                <span>{name}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="cc-panel cc-recent">
          <h2>
            <Megaphone />
            {t('Recent Notices', 'সাম্প্রতিক নোটিশ')}
            <Link href={base + 'notices'}>
              {t('View all', 'সব দেখুন')}
              <ArrowRight />
            </Link>
          </h2>
          {d.recent_notices.slice(0, 3).map((n) => (
            <Link key={n.id} className="cc-row" href={base + 'notices'}>
              <i />
              <div>
                <strong>{(bn && n.title_bn) || n.title}</strong>
                <small>
                  {date(n.published_at)}　|　{n.audience}
                </small>
              </div>
            </Link>
          ))}
          {!d.recent_notices.length && (
            <div className="cc-empty">
              {t('No notices published', 'নোটিশ নেই')}
            </div>
          )}
        </section>
        <section className="cc-panel cc-exams">
          <h2>
            <ClipboardList />
            {t('Upcoming Exams', 'আসন্ন পরীক্ষা')}
          </h2>
          {exams()}
        </section>
        <section className="cc-panel cc-pilot">
          <div className="cc-art">
            <h2>
              <Sparkles />
              AI Copilot<small>{t('Concept preview', 'ধারণার প্রিভিউ')}</small>
            </h2>
            <h3>
              {t('How can I help you today?', 'কীভাবে সাহায্য করতে পারি?')}
            </h3>
          </div>
          <div className="cc-prompts">
            {suggestions.map(([Icon, title, text], i) => (
              <button key={title} onClick={() => show(text)}>
                <Icon />
                <span>
                  {title}
                  {i === 4 && (
                    <small>
                      {t(
                        'Data extraction from files · Coming soon',
                        'নথি থেকে তথ্য সংগ্রহ · শীঘ্রই আসছে',
                      )}
                    </small>
                  )}
                </span>
                {i !== 4 && <ChevronRight />}
              </button>
            ))}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const q = prompt.trim().toLowerCase();
                if (!q) return;
                show(
                  /attendance|উপস্থিত/.test(q)
                    ? suggestions[2][2]
                    : /remind|স্মরণ/.test(q)
                      ? suggestions[1][2]
                      : /fee|collect|finance|ফি|আদায়/.test(q)
                        ? finance
                        : /notice|নোটিশ/.test(q)
                          ? suggestions[3][2]
                          : suggestions[0][2],
                );
                setPrompt('');
              }}
            >
              <Sparkles />
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={t(
                  'Ask about your school…',
                  'স্কুল সম্পর্কে জিজ্ঞাসা করুন…',
                )}
              />
              <button aria-label="Ask">
                <Send />
              </button>
            </form>
          </div>
        </section>
        <section className="cc-panel cc-agenda">
          <h2>
            <Calendar />
            {t("Today's agenda", 'আজকের সূচি')}
            <Link href={base + 'exams'}>
              {t('View calendar', 'পরীক্ষাসূচি')} ↗
            </Link>
          </h2>
          {exams(true)}
        </section>
      </div>
      <dialog ref={dialog} className="cc-panel cc-dialog">
        <h2>
          <Sparkles />
          AI Copilot · {t('Local preview', 'স্থানীয় প্রিভিউ')}
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </h2>
        <p>{response}</p>
        <div>
          <Link href={base + 'notices'}>{t('Notices', 'নোটিশ')}</Link>
          <Link href={base + 'result-cards'}>{t('Results', 'ফলাফল')}</Link>
        </div>
      </dialog>
    </div>
  );
}
