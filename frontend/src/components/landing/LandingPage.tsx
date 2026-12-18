'use client';
import { useEffect, useState, useRef, FormEvent } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Phone,
  Mail,
  Clock,
  MapPin,
  CalendarDays,
  GraduationCap,
  BookOpen,
  Users,
  Laptop,
  ShieldCheck,
  Coins,
  ChartNoAxesColumnIncreasing,
  Star,
  FlaskConical,
  Trophy,
  Globe,
  Facebook,
  Youtube,
  Instagram,
  Linkedin,
  Megaphone,
  User,
  Send,
  FileText,
  Pin,
  CirclePlay,
  Pencil,
  LucideIcon,
} from 'lucide-react';
import { readPage, Config, Page, Fields, Notice } from './campus';
import './campus.css';

export const icons: Record<string, LucideIcon> = {
  GraduationCap,
  CalendarDays,
  Chart: ChartNoAxesColumnIncreasing,
  Coins,
  Laptop,
  ShieldCheck,
  BookOpen,
  Users,
  Star,
  FlaskConical,
  Trophy,
  Globe,
  Facebook,
  Youtube,
  Instagram,
  Linkedin,
  FileText,
  User,
  Mail,
  Phone,
};
function Icon({ name }: { name: string }) {
  const Component = icons[name] || BookOpen;
  return <Component />;
}
const photos = [
  [22, 502, 232, 234],
  [526, 503, 171, 102],
  [32, 835, 210, 101],
  [261, 835, 210, 101],
  [488, 835, 209, 101],
  [26, 1274, 163, 91],
  [200, 1274, 158, 91],
  [370, 1274, 158, 91],
  [540, 1274, 161, 91],
  [30, 1622, 212, 95],
  [259, 1622, 210, 95],
  [486, 1622, 211, 95],
];
export function Photo({ src, alt = '' }: { src: string; alt?: string }) {
  const rect = src?.startsWith('photo:') ? photos[Number(src.slice(6))] : null;
  if (!rect)
    return src ? <img className="cp-photo" src={src} alt={alt} /> : null;
  const [x, y, w, h] = rect;
  return (
    <svg
      className="cp-photo"
      role="img"
      aria-label={alt}
      viewBox={rect.join(' ')}
      preserveAspectRatio="xMidYMid slice"
      style={{ aspectRatio: w + '/' + h }}
    >
      <image href="/campus-photos.png" width="724" height="2172" />
    </svg>
  );
}
export default function LandingPage() {
  const { locale } = useParams<{ locale: string }>();
  const { data, isError, refetch } = useQuery({
    queryKey: ['landing-page'],
    retry: 1,
    queryFn: async () => {
      const response = await fetch('/api/v1/landing-page', {
        cache: 'no-store',
      });
      const json = await response.json();
      if (!response.ok || !json.data?.config) throw Error('Unavailable');
      return json.data as {
        config: Config;
        notices: Notice[];
        institution_id: number;
        notices_enabled?: boolean;
      };
    },
  });
  useEffect(() => {
    if (!window.BroadcastChannel) return;
    const ch = new BroadcastChannel('landing-page-refresh');
    ch.onmessage = () => refetch();
    return () => ch.close();
  }, [refetch]);
  if (!data)
    return (
      <div className="grid min-h-screen place-items-center bg-white text-purple-900">
        {isError ? (
          <button onClick={() => refetch()}>Website unavailable · Retry</button>
        ) : (
          <GraduationCap className="animate-pulse" size={56} />
        )}
      </div>
    );
  const page = readPage(data.config);
  if (data.notices_enabled === false) page.notices.hidden = true;
  return (
    <Campus
      page={page}
      locale={locale}
      notices={data.notices}
      school={data.institution_id}
    />
  );
}
export function Campus({
  page,
  locale,
  notices = [],
  school,
}: {
  page: Page;
  locale: string;
  notices?: Notice[];
  school?: number;
}) {
  const [menu, setMenu] = useState(false),
    [index, setIndex] = useState(0),
    [modal, setModal] = useState<Fields[] | null>(null),
    [status, setStatus] = useState('');
  const [verification, setVerification] = useState('');
  async function verify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const token = String(
      new FormData(e.currentTarget).get('token') || '',
    ).trim();
    if (!/^[a-z0-9_-]+$/i.test(token)) {
      setVerification('Invalid token');
      return;
    }
    try {
      const res = await fetch(
        '/api/v1/result-cards/verify/' + encodeURIComponent(token),
      );
      const result = await res.json();
      setVerification(
        result.verified
          ? [
              result.data.institution,
              result.data.student_name,
              result.data.session,
              result.data.exam,
            ].join(' · ')
          : result.message || 'Invalid token',
      );
    } catch {
      setVerification('Unable to verify');
    }
  }
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
  }, [modal]);
  const bn = locale === 'bn';
  const t = (f: Fields, k = 'title') => (bn && f[k + '_bn']) || f[k] || '';
  const field = (id: string, k = 'title') => t(page[id].fields, k);
  const visible = (id: string) => !page[id].hidden;
  const items = (id: string) => page[id].items || [];
  const href = (url: string) =>
    !url
      ? '#'
      : /^\/(?!\/|en(?:\/|$)|bn(?:\/|$)|api\/)/.test(url)
        ? '/' + locale + url
        : /^(https?:\/\/|mailto:|tel:|#|\/[^/])/i.test(url)
          ? url
          : '#';
  const date = (
    v: string,
    options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  ) =>
    v && !isNaN(Date.parse(v))
      ? new Date(v).toLocaleDateString(bn ? 'bn-BD' : 'en-GB', options)
      : '';
  const board: Fields[] = [
    ...items('notices'),
    ...notices.map((n) => ({
      title: n.title,
      title_bn: n.title_bn || '',
      description: n.body || '',
      description_bn: n.body_bn || '',
      date: n.published_at,
    })),
  ];
  const current = board[index % board.length];
  const brand = (
    <a className="cp-brand" href="#home">
      {field('header', 'logo') ? (
        <Photo src={field('header', 'logo')} />
      ) : (
        <span>
          <BookOpen />
        </span>
      )}
      {field('header', 'name')}
    </a>
  );
  const nav = (id: string) =>
    items(id).map((a, i) => (
      <a key={i} href={href(a.url)} onClick={() => setMenu(false)}>
        {t(a)}
      </a>
    ));
  const action = (id: string) => (
    <a className="cp-btn" href={href(field(id, 'url'))}>
      {id === 'hero' && <Pencil />}
      {field(id, 'button')} <ArrowRight />
    </a>
  );
  const heading = (id: string) => (
    <div className="cp-heading">
      {field(id, 'label') && <small>{field(id, 'label')}</small>}
      <h2>{field(id)}</h2>
      {field(id, 'description') && <p>{field(id, 'description')}</p>}
    </div>
  );
  const details = (row: Fields, children: React.ReactNode) =>
    row.url ? (
      <a href={href(row.url)}>{children}</a>
    ) : (
      <button type="button" onClick={() => setModal([row])}>
        {children}
      </button>
    );
  const all = (id: string) =>
    (id === 'notices' ? board : items(id)).length > 0 && (
      <button
        className="cp-more"
        onClick={() => setModal(id === 'notices' ? board : items(id))}
      >
        {field(id, 'button')} <ArrowRight />
      </button>
    );
  const cards = (id: string, cols: number) =>
    visible(id) && (
      <section key={id} id={id} className={'cp-section cp-' + id}>
        <div className="cp-wrap">
          <div className="cp-between">
            {heading(id)}
            {id === 'news' && all(id)}
          </div>
          <div className={'cp-grid cp-cols' + cols}>
            {items(id)
              .slice(0, id === 'news' ? 3 : undefined)
              .map((a, i) => (
                <article key={i}>
                  {details(
                    a,
                    <>
                      {a.image && <Photo src={a.image} alt={t(a)} />}
                      <div className="cp-info">
                        {a.date && (
                          <time>
                            <CalendarDays />
                            {date(a.date)}
                          </time>
                        )}
                        <div className="cp-title">
                          {a.icon && <Icon name={a.icon} />}
                          <div>
                            <h3>{t(a)}</h3>
                            {a.grade && <span>{t(a, 'grade')}</span>}
                          </div>
                          {id === 'academic' && <ArrowRight />}
                        </div>
                        <p>{t(a, 'description')}</p>
                      </div>
                    </>,
                  )}
                </article>
              ))}
          </div>
        </div>
      </section>
    );
  const contact = (key: string) => field('contact', key);
  const contacts = ['address', 'phone', 'email', 'hours'].map((key, i) => {
    const Symbol = [MapPin, Phone, Mail, Clock][i];
    return (
      <div className="cp-line" key={key}>
        <Symbol />
        <div>
          <strong>
            {bn
              ? ['ঠিকানা', 'ফোন', 'ইমেইল', 'অফিসের সময়'][i]
              : ['Address', 'Phone', 'Email', 'Office Hours'][i]}
          </strong>
          {i === 1 || i === 2 ? (
            <a href={(i === 1 ? 'tel:' : 'mailto:') + contact(key)}>
              {contact(key)}
            </a>
          ) : (
            contact(key)
          )}
        </div>
      </div>
    );
  });
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!school) return;
    const form = e.currentTarget,
      values = Object.fromEntries(new FormData(form));
    setStatus('…');
    try {
      const res = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...values,
          institution_id: school,
          subject: contact('form').slice(0, 180) + ' · ' + values.phone,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw Error();
      form.reset();
      setStatus(bn ? 'বার্তা পাঠানো হয়েছে।' : 'Message sent.');
    } catch {
      setStatus(
        bn
          ? 'পাঠানো যায়নি। সরাসরি ইমেইল করুন।'
          : 'Unable to send. Please email the school directly.',
      );
    }
  }
  return (
    <main
      className="campus-page"
      id="home"
      lang={locale}
      onClick={(e) => {
        if ((e.target as Element).closest('a[href="#verify"]')) {
          e.preventDefault();
          setVerification('');
          setModal([]);
        }
      }}
    >
      <div className="cp-top">
        <div className="cp-wrap">
          <span>
            <Clock />
            {field('header', 'hours')}
          </span>
          <a href={'tel:' + contact('phone')}>
            <Phone />
            {contact('phone')}
          </a>
          <a href={'mailto:' + contact('email')}>
            <Mail />
            {contact('email')}
          </a>
          <div>
            {['bn', 'en'].map((l) => (
              <a
                className={l === locale ? 'selected' : ''}
                key={l}
                href={'/' + l}
              >
                {l === 'bn' ? 'বাংলা' : 'EN'}
              </a>
            ))}
          </div>
        </div>
      </div>
      <header className="cp-wrap">
        {brand}
        <nav className={menu ? 'open' : ''}>{nav('header')}</nav>
        <a className="cp-btn purple" href={href(field('header', 'loginUrl'))}>
          <User />
          {field('header', 'login')}
        </a>
        <button
          className="cp-menu"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      {visible('hero') && (
        <section className="cp-hero">
          <Photo src={field('hero', 'image')} />
          <div className="cp-wrap">
            <h1>
              {field('hero')}
              <br />
              <em>{field('hero', 'accent')}</em>
            </h1>
            <p>{field('hero', 'description')}</p>
            <div>
              {action('hero')}
              <a
                className="cp-btn outline"
                href={href(field('hero', 'secondaryUrl'))}
              >
                <CirclePlay />
                {field('hero', 'secondary')}
              </a>
            </div>
          </div>
        </section>
      )}
      {visible('notices') && current && (
        <div className="cp-ticker">
          <div className="cp-wrap">
            <Megaphone />
            <b>{field('notices', 'label')}</b>
            {details(current, t(current))}
            {board.length > 1 &&
              [-1, 1].map((d) => (
                <button
                  key={d}
                  aria-label={d < 0 ? 'Previous' : 'Next'}
                  onClick={() =>
                    setIndex((index + board.length + d) % board.length)
                  }
                >
                  {d < 0 ? <ChevronLeft /> : <ChevronRight />}
                </button>
              ))}
          </div>
        </div>
      )}
      {visible('shortcuts') && (
        <div className="cp-wrap cp-shortcuts">
          {items('shortcuts').map((a, i) => (
            <a key={i} href={href(a.url)}>
              <Icon name={a.icon} />
              <b>{t(a)}</b>
            </a>
          ))}
        </div>
      )}
      <section id="about" className="cp-wrap cp-about">
        {visible('about') && (
          <>
            <Photo src={field('about', 'image')} alt={field('about')} />
            <div>
              {heading('about')}
              <h3>
                <BookOpen />
                {field('about', 'mission')}
              </h3>
              <p>{field('about', 'text')}</p>
              {action('about')}
            </div>
          </>
        )}
        {visible('principal') && (
          <aside>
            <Photo
              src={field('principal', 'image')}
              alt={field('principal', 'name')}
            />
            <h3>{field('principal')}</h3>
            <blockquote>{field('principal', 'description')}</blockquote>
            <b>{field('principal', 'name')}</b>
            <small>{field('principal', 'role')}</small>
          </aside>
        )}
      </section>
      {cards('academic', 3)}
      <div className="cp-wrap cp-board">
        {['notices', 'events'].filter(visible).map((id, i) => {
          const isNotice = id === 'notices',
            rows = isNotice ? board : items(id);
          return (
            <section key={id} id={id}>
              <div className="cp-between">
                {isNotice ? <FileText /> : <CalendarDays />}
                <h2>{field(id)}</h2>
                {all(id)}
              </div>
              <div>
                {rows.slice(0, isNotice ? 4 : 3).map((a, j) => (
                  <div key={j}>
                    {details(
                      a,
                      <>
                        {isNotice ? (
                          <Pin />
                        ) : (
                          <strong>
                            {date(a.date, { day: 'numeric' })}
                            <small>{date(a.date, { month: 'short' })}</small>
                          </strong>
                        )}
                        <div>
                          <b>{t(a)}</b>
                          {isNotice ? (
                            <time>
                              <CalendarDays />
                              {date(a.date)}
                            </time>
                          ) : (
                            <time>
                              <MapPin />
                              {t(a, 'location')} <Clock />
                              {a.time}
                            </time>
                          )}
                        </div>
                      </>,
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      {cards('campus', 4)}
      {cards('why', 4)}
      {cards('news', 3)}
      {visible('admission') && (
        <section id="admission" className="cp-admit">
          <Photo src={field('admission', 'image')} />
          <div className="cp-wrap">
            <GraduationCap />
            {heading('admission')}
            {action('admission')}
          </div>
        </section>
      )}
      {visible('contact') && (
        <section id="contact">
          <div className="cp-wrap cp-contact">
            <div>
              {heading('contact')}
              {contacts}
            </div>
            <form onSubmit={submit}>
              <h2>{contact('form')}</h2>
              {['name', 'phone', 'email', 'message'].map((k) => (
                <label key={k}>
                  {contact(k + 'Label')} *
                  {k === 'message' ? (
                    <textarea required maxLength={5000} name={k} />
                  ) : (
                    <input
                      required
                      name={k}
                      maxLength={k === 'phone' ? 40 : 255}
                      type={
                        k === 'email' ? 'email' : k === 'phone' ? 'tel' : 'text'
                      }
                    />
                  )}
                </label>
              ))}
              <button
                disabled={!school || status === '…'}
                className="cp-btn purple"
              >
                <Send />
                {contact('button')}
              </button>
              <span role="status">{status}</span>
            </form>
          </div>
        </section>
      )}
      {visible('footer') && (
        <footer>
          <div className="cp-wrap cp-grid cp-cols4">
            <div>
              {brand}
              <p>{field('footer', 'description')}</p>
            </div>
            <div>
              <b>{field('footer', 'links')}</b>
              {nav('header')}
            </div>
            <div>
              <b>{field('footer', 'portals')}</b>
              {nav('footer')}
            </div>
            <div>
              <b>{field('footer', 'contact')}</b>
              {contacts.slice(0, 3)}
              {visible('social') &&
                items('social').map((a, i) => (
                  <a key={i} aria-label={t(a)} href={href(a.url)}>
                    <Icon name={a.icon} />
                  </a>
                ))}
            </div>
          </div>
          <div className="cp-wrap">
            © {new Date().getFullYear()} {field('header', 'name')}.{' '}
            {field('footer', 'copyright')}
          </div>
        </footer>
      )}
      <dialog ref={dialog} onClose={() => setModal(null)}>
        <button aria-label="Close" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {modal?.length === 0 && (
          <form onSubmit={verify}>
            <h2>{bn ? 'সনদ যাচাই' : 'Certificate verification'}</h2>
            <input
              className="input my-4"
              name="token"
              required
              placeholder={bn ? 'যাচাইকরণ টোকেন' : 'Verification token'}
            />
            <button className="cp-btn">{bn ? 'যাচাই করুন' : 'Verify'}</button>
            <p role="status">{verification}</p>
          </form>
        )}
        {modal?.map((a, i) => (
          <article key={i}>
            {a.image && <Photo src={a.image} />}
            <h2>{t(a)}</h2>
            <time>
              {date(a.date)} {t(a, 'location')} {a.time}
            </time>
            <p>{t(a, 'description')}</p>
            {a.url && <a href={href(a.url)}>{t(a)} ↗</a>}
          </article>
        ))}
      </dialog>
    </main>
  );
}
