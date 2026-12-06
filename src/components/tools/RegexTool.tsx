import { AlertCircle, Copy } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useToast } from '../ToastProvider';

const PRESETS = [
  { label: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', flags: 'g' },
  { label: 'HEX Color', pattern: '#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b', flags: 'g' },
  { label: 'SemVer', pattern: '\\b(\\d+)\\.(\\d+)\\.(\\d+)\\b', flags: 'g' },
  { label: 'URL', pattern: 'https?:\\/\\/[\\w.-]+(?:\\.[\\w.-]+)+[\\w\\-._~:/?#[\\]@!$&\'()*+,;=]*', flags: 'g' },
];

const DEFAULT_TEXT = `Contact Artheid Studio at artheidstudio@gmail.com
Storefront: https://pleyapp.artheid.workers.dev
Support: https://support.artheid.workers.dev
Release: 2.4.0 · Palette: #111827 and #F9FAFB`;

export function RegexTool() {
  const { showToast } = useToast();
  const [pattern, setPattern] = useState(PRESETS[3].pattern);
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState(DEFAULT_TEXT);

  const result = useMemo(() => {
    if (!pattern) {
      return { valid: true, matches: [] as { match: string; index: number; groups: string[] }[], error: '' };
    }
    try {
      const normalizedFlags = flags.includes('g') ? flags : `${flags}g`;
      const regex = new RegExp(pattern, normalizedFlags);
      const matches: { match: string; index: number; groups: string[] }[] = [];
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = regex.exec(text)) !== null && guard < 200) {
        guard++;
        matches.push({
          match: m[0],
          index: m.index,
          groups: m.slice(1).map((g) => g ?? ''),
        });
        if (m[0].length === 0) {
          regex.lastIndex++;
        }
        if (!flags.includes('g')) break;
      }
      return { valid: true, matches, error: '' };
    } catch (err) {
      return {
        valid: false,
        matches: [],
        error: err instanceof Error ? err.message : 'Invalid regular expression',
      };
    }
  }, [pattern, flags, text]);

  const highlightedParts = useMemo(() => {
    if (!result.valid || result.matches.length === 0) {
      return [{ text, isMatch: false }];
    }
    const parts: { text: string; isMatch: boolean }[] = [];
    let cursor = 0;
    for (const item of result.matches) {
      if (item.index > cursor) {
        parts.push({ text: text.slice(cursor, item.index), isMatch: false });
      }
      if (item.match.length > 0) {
        parts.push({ text: item.match, isMatch: true });
        cursor = item.index + item.match.length;
      }
    }
    if (cursor < text.length) {
      parts.push({ text: text.slice(cursor), isMatch: false });
    }
    return parts;
  }, [result, text]);

  const toggleFlag = (flag: string) => {
    setFlags((prev) => (prev.includes(flag) ? prev.replace(flag, '') : prev + flag));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setPattern(p.pattern);
                  setFlags(p.flags);
                  showToast(`Applied ${p.label} pattern`, 'info');
                }}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {(['g', 'i', 'm', 's'] as const).map((flag) => {
              const active = flags.includes(flag);
              return (
                <button
                  key={flag}
                  type="button"
                  onClick={() => toggleFlag(flag)}
                  className={`h-8 w-8 rounded-lg font-mono text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-gray-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-800 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                >
                  {flag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 dark:border-gray-800 dark:bg-zinc-950">
          <span className="font-mono text-sm text-gray-400">/</span>
          <input
            type="text"
            aria-label="Regular expression pattern"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="min-w-0 flex-1 bg-transparent font-mono text-sm text-gray-900 focus:outline-none dark:text-zinc-100"
          />
          <span className="font-mono text-sm text-gray-400">/{flags}</span>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(`/${pattern}/${flags}`);
              showToast('Copied RegExp literal', 'success');
            }}
            aria-label="Copy regex pattern"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-200/70 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {!result.valid && (
          <div className="mt-3 flex items-center gap-2 text-xs font-medium text-red-700 dark:text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{result.error}</span>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <label htmlFor="regex-corpus" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300">
            Test String
          </label>
          <textarea
            id="regex-corpus"
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-3 block w-full rounded-xl border border-gray-200 bg-transparent p-3.5 font-mono text-xs leading-relaxed text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
          />
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold text-gray-700 dark:text-zinc-300">
              Match Highlight Preview
            </h4>
            <span className="font-mono text-xs tabular-nums text-gray-500 dark:text-zinc-400">
              {result.matches.length} {result.matches.length === 1 ? 'match' : 'matches'}
            </span>
          </div>
          <div className="mt-3 min-h-[11rem] whitespace-pre-wrap break-words rounded-xl border border-gray-200 bg-gray-50 p-3.5 font-mono text-xs leading-relaxed text-gray-800 dark:border-gray-800 dark:bg-zinc-950 dark:text-zinc-200">
            {highlightedParts.map((part, idx) =>
              part.isMatch ? (
                <mark
                  key={idx}
                  className="rounded bg-amber-200/80 px-0.5 text-gray-950 dark:bg-amber-400/30 dark:text-amber-200"
                >
                  {part.text}
                </mark>
              ) : (
                <React.Fragment key={idx}>{part.text}</React.Fragment>
              )
            )}
          </div>
        </div>
      </div>

      {result.matches.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="border-b border-gray-200 px-5 py-3 dark:border-gray-800">
            <h4 className="font-display text-sm font-semibold text-gray-900 dark:text-zinc-100">
              Captured Matches
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gray-200 bg-gray-50/80 text-gray-500 dark:border-gray-800 dark:bg-zinc-950/60 dark:text-zinc-400">
                <tr>
                  <th className="px-5 py-2.5 font-medium">#</th>
                  <th className="px-5 py-2.5 font-medium">Matched Text</th>
                  <th className="px-5 py-2.5 font-medium text-right">Index</th>
                  <th className="px-5 py-2.5 font-medium">Groups</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {result.matches.slice(0, 25).map((m, i) => (
                  <tr key={`${m.index}-${i}`} className="hover:bg-gray-50/70 dark:hover:bg-zinc-800/40">
                    <td className="px-5 py-2.5 font-mono tabular-nums text-gray-500 dark:text-zinc-400">
                      {i + 1}
                    </td>
                    <td className="px-5 py-2.5 font-mono text-gray-900 dark:text-zinc-100">{m.match}</td>
                    <td className="px-5 py-2.5 text-right font-mono tabular-nums text-gray-600 dark:text-zinc-400">
                      {m.index}
                    </td>
                    <td className="px-5 py-2.5 font-mono text-gray-600 dark:text-zinc-400">
                      {m.groups.length > 0 ? m.groups.join(' · ') : 'None'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
