'use client';
import { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api, uploadLandingImage } from '@/lib/api';
import { toast } from 'sonner';
import { Campus, icons, Photo } from './LandingPage';
import { defaults, templates, readPage, Fields, Config, Page } from './campus';

export default function WebsiteEditor({ schoolId }: { schoolId?: number }) {
  const cache = useQueryClient();
  const path = schoolId
    ? '/super-admin/institutions/' + schoolId
    : '/landing-page';
  const { data, isError, refetch } = useQuery({
    queryKey: ['website-editor', schoolId],
    queryFn: async () => {
      const res = await api<Config & { landing_config?: Config }>(
        schoolId ? path : path + '/config',
      );
      if (!res.success || !res.data) throw Error(res.message);
      return readPage(res.data.landing_config || res.data);
    },
  });
  const [draft, setDraft] = useState<Page | null>(null);
  const [section, setSection] = useState('header'),
    [lang, setLang] = useState('en'),
    [preview, setPreview] = useState(false),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!draft) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = '';
    }
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [draft]);
  const page = draft || data;
  if (!page)
    return isError ? (
      <button className="btn btn-primary" onClick={() => refetch()}>
        Retry loading website
      </button>
    ) : (
      <p>Loading website…</p>
    );
  const block = page[section],
    rows = block.items || [];
  const template = templates[section] || defaults[section].items?.[0];
  function change(values: Partial<typeof block>) {
    setDraft({ ...page, [section]: { ...block, ...values } });
  }
  function move(i: number, offset: number) {
    const next = rows.slice();
    const [row] = next.splice(i, 1);
    next.splice(i + offset, 0, row);
    change({ items: next });
  }
  async function publish() {
    if (!page) return;
    const { name, name_bn, logo } = page.header.fields;
    const { email, phone, address } = page.contact.fields;
    if (!name?.trim() || !email?.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
      toast.error('Enter a school name and a valid contact email.');
      return;
    }
    setBusy(true);
    try {
      const config = {
        campus: page,
        site: {
          schoolName: name,
          schoolName_bn: name_bn || name,
          logoUrl: logo,
        },
        contact: { email, phone, address },
      };
      const result = await api<Config>(schoolId ? path + '/config' : path, {
        method: 'PUT',
        body: JSON.stringify({ config }),
      });
      if (!result.success)
        throw Error(
          Object.values(result.errors || {}).flat()[0] ||
            result.message ||
            'Unable to save',
        );
      cache.setQueryData(['website-editor', schoolId], page);
      setDraft(null);
      cache.invalidateQueries({ queryKey: ['super-admin-school', schoolId] });
      cache.invalidateQueries({ queryKey: ['landing-page'] });
      if (window.BroadcastChannel) {
        const channel = new BroadcastChannel('landing-page-refresh');
        channel.postMessage('updated');
        channel.close();
      }
      toast.success('Website published');
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function controls(schema: Fields, row: Fields, index?: number) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Object.keys(schema)
          .filter((k) => !k.endsWith('_bn'))
          .map((k) => {
            const key = lang === 'bn' && k + '_bn' in schema ? k + '_bn' : k;
            const value = row[key] || '';
            const set = (v: string) => {
              const updated = { ...row, [key]: v };
              if (index === undefined) change({ fields: updated });
              else
                change({
                  items: rows.map((a, i) => (i === index ? updated : a)),
                });
            };
            const label =
              k
                .replace(/([A-Z])/g, ' $1')
                .replace(/^./, (s) => s.toUpperCase()) +
              (key !== k ? ' · বাংলা' : '');
            const image = k === 'image' || k === 'logo';
            const long = ['description', 'text'].includes(k);
            return (
              <div key={key} className={image || long ? 'md:col-span-2' : ''}>
                <label className="block text-sm font-medium text-slate-700">
                  {label}
                  {k === 'icon' ? (
                    <select
                      className="input mt-1"
                      value={value}
                      onChange={(e) => set(e.target.value)}
                    >
                      <option value="">None</option>
                      {Object.keys(icons).map((icon) => (
                        <option key={icon}>{icon}</option>
                      ))}
                    </select>
                  ) : long ? (
                    <textarea
                      rows={4}
                      className="input mt-1"
                      value={value}
                      onChange={(e) => set(e.target.value)}
                    />
                  ) : (
                    <input
                      className="input mt-1"
                      type={k === 'date' ? 'date' : 'text'}
                      placeholder={
                        key !== k
                          ? row[k]
                          : image
                            ? 'Image URL or upload below'
                            : k.toLowerCase().endsWith('url')
                              ? '#contact, /login or https://…'
                              : ''
                      }
                      value={value}
                      onChange={(e) => set(e.target.value)}
                    />
                  )}
                </label>
                {image && (
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {value && (
                      <div className="w-28 overflow-hidden rounded-lg">
                        <Photo src={value} />
                      </div>
                    )}
                    <input
                      type="file"
                      aria-label={'Upload ' + label}
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="max-w-full text-sm"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        setBusy(true);
                        try {
                          const result = await uploadLandingImage(
                            k === 'logo' ? 'logo' : 'gallery',
                            file,
                          );
                          if (!result.success || !result.data)
                            throw Error(result.message || 'Upload failed');
                          set(result.data.url);
                        } catch (e) {
                          toast.error((e as Error).message);
                        } finally {
                          setBusy(false);
                        }
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-4">
        <div className="mr-auto">
          <h2 className="font-bold text-slate-900">School website</h2>
          <p className="text-xs text-slate-500">
            {draft ? 'Unpublished changes' : 'Published content'}
          </p>
        </div>
        <select
          aria-label="Content language"
          className="rounded-lg border p-2"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="en">English</option>
          <option value="bn">বাংলা</option>
        </select>
        <button
          className="btn btn-secondary"
          onClick={() => setPreview(!preview)}
        >
          {preview ? 'Edit content' : 'Preview'}
        </button>
        <button
          disabled={!draft || busy}
          className="btn btn-primary"
          onClick={publish}
        >
          {busy ? 'Working…' : 'Publish changes'}
        </button>
      </div>
      {preview ? (
        <Campus page={page} locale={lang} />
      ) : (
        <fieldset
          disabled={busy}
          className="grid min-w-0 gap-5 lg:grid-cols-[190px_minmax(0,1fr)]"
        >
          <div className="flex flex-wrap gap-1 self-start rounded-xl border bg-white p-2 lg:flex-col">
            {Object.keys(defaults).map((id) => (
              <button
                key={id}
                className={
                  'rounded-lg px-3 py-2 text-left text-sm font-semibold ' +
                  (section === id
                    ? 'bg-purple-100 text-purple-900'
                    : 'text-slate-600 hover:bg-slate-50')
                }
                onClick={() => setSection(id)}
              >
                {(
                  {
                    header: 'Brand & navigation',
                    hero: 'Hero banner',
                    academic: 'Programs',
                    why: 'Why choose us',
                    campus: 'Campus life',
                    social: 'Social links',
                    shortcuts: 'Quick links',
                  } as Fields
                )[id] || id.charAt(0).toUpperCase() + id.slice(1)}
                {page[id].hidden ? ' · hidden' : ''}
              </button>
            ))}
          </div>
          <div
            key={section}
            className="min-w-0 space-y-5 rounded-xl border bg-white p-5"
          >
            <div className="flex justify-between">
              <h3 className="text-lg font-bold capitalize">{section}</h3>
              {section !== 'header' && (
                <label className="text-sm">
                  <input
                    type="checkbox"
                    checked={!block.hidden}
                    onChange={(e) => change({ hidden: !e.target.checked })}
                  />{' '}
                  Show on website
                </label>
              )}
            </div>
            {section === 'notices' && (
              <p className="text-sm text-slate-600">
                Website notices appear first, followed by published notices from
                the school notice board.
              </p>
            )}
            {controls(defaults[section].fields, block.fields)}
            {rows.map((row, i) => (
              <div
                className="space-y-4 rounded-xl border bg-slate-50 p-4"
                key={i}
              >
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <b className="mr-auto">
                    {i + 1}. {row.title || 'New item'}
                  </b>
                  <button
                    disabled={!i}
                    className="disabled:opacity-30"
                    onClick={() => move(i, -1)}
                  >
                    ↑ Up
                  </button>
                  <button
                    disabled={i === rows.length - 1}
                    className="disabled:opacity-30"
                    onClick={() => move(i, 1)}
                  >
                    ↓ Down
                  </button>
                  <button
                    className="text-red-700"
                    onClick={() =>
                      change({ items: rows.filter((_, j) => j !== i) })
                    }
                  >
                    Remove
                  </button>
                </div>
                {controls(template, row, i)}
              </div>
            ))}
            {template && (
              <button
                className="btn btn-secondary"
                onClick={() =>
                  change({
                    items: [
                      ...rows,
                      Object.fromEntries(
                        Object.keys(template).map((k) => [k, '']),
                      ),
                    ],
                  })
                }
              >
                + Add item
              </button>
            )}
          </div>
        </fieldset>
      )}
    </div>
  );
}
