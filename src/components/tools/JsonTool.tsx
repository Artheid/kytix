import { CheckCircle2, Copy, Download, Minimize2, Sparkles, Trash2, Upload, AlertTriangle } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { useToast } from '../ToastProvider';

const SAMPLE_JSON = `{
  "studio": "Artheid Studio",
  "product": "OmniKit",
  "runtime": "client-side",
  "ecosystem": {
    "store": "PleyApp",
    "storeUrl": "https://pleyapp.artheid.workers.dev",
    "supportUrl": "https://support.artheid.workers.dev"
  },
  "features": [
    "JSON Formatting",
    "WCAG Contrast Audit",
    "Web Crypto Hashing",
    "JWT Inspection"
  ],
  "zeroDependencies": true
}`;

function sortObjectKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortObjectKeys);
  }
  if (value !== null && typeof value === 'object') {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      sorted[key] = sortObjectKeys((value as Record<string, unknown>)[key]);
    }
    return sorted;
  }
  return value;
}

function inspectJsonStats(value: unknown, depth = 0): { keys: number; maxDepth: number } {
  if (Array.isArray(value)) {
    let keys = 0;
    let maxDepth = depth;
    for (const item of value) {
      const child = inspectJsonStats(item, depth + 1);
      keys += child.keys;
      if (child.maxDepth > maxDepth) maxDepth = child.maxDepth;
    }
    return { keys, maxDepth };
  }
  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    let keys = entries.length;
    let maxDepth = entries.length > 0 ? depth + 1 : depth;
    for (const [, val] of entries) {
      const child = inspectJsonStats(val, depth + 1);
      keys += child.keys;
      if (child.maxDepth > maxDepth) maxDepth = child.maxDepth;
    }
    return { keys, maxDepth };
  }
  return { keys: 0, maxDepth: depth };
}

export function JsonTool() {
  const { showToast } = useToast();
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<2 | 4>(2);
  const fileRef = useRef<HTMLInputElement>(null);

  const analysis = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      return { valid: false, empty: true, error: 'Enter or paste JSON to validate.', keys: 0, depth: 0, bytes: 0 };
    }
    const bytes = new Blob([input]).size;
    try {
      const parsed = JSON.parse(input);
      const stats = inspectJsonStats(parsed);
      return { valid: true, empty: false, parsed, keys: stats.keys, depth: stats.maxDepth, bytes, error: '' };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Invalid JSON syntax';
      return { valid: false, empty: false, error: msg, keys: 0, depth: 0, bytes };
    }
  }, [input]);

  const handleFormat = () => {
    if (!analysis.valid) {
      showToast('Cannot format invalid JSON', 'error', analysis.error);
      return;
    }
    setInput(JSON.stringify(analysis.parsed, null, indent));
    showToast(`Formatted with ${indent}-space indentation`, 'success');
  };

  const handleMinify = () => {
    if (!analysis.valid) {
      showToast('Cannot minify invalid JSON', 'error', analysis.error);
      return;
    }
    setInput(JSON.stringify(analysis.parsed));
    showToast('JSON minified', 'success');
  };

  const handleSortKeys = () => {
    if (!analysis.valid) {
      showToast('Cannot sort invalid JSON', 'error', analysis.error);
      return;
    }
    setInput(JSON.stringify(sortObjectKeys(analysis.parsed), null, indent));
    showToast('Object keys sorted alphabetically', 'success');
  };

  const handleCopy = async () => {
    if (!input.trim()) {
      showToast('Nothing to copy', 'info');
      return;
    }
    try {
      await navigator.clipboard.writeText(input);
      showToast('JSON copied to clipboard', 'success');
    } catch {
      showToast('Clipboard permission denied', 'error');
    }
  };

  const handleDownload = () => {
    if (!input.trim()) {
      showToast('Nothing to download', 'info');
      return;
    }
    const blob = new Blob([input], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'omnikit-formatted.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded omnikit-formatted.json', 'success');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setInput(reader.result);
        showToast(`Loaded ${file.name}`, 'success');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleFormat}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gray-900 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Format</span>
          </button>
          <button
            type="button"
            onClick={handleMinify}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-900 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <Minimize2 className="h-4 w-4" aria-hidden="true" />
            <span>Minify</span>
          </button>
          <button
            type="button"
            onClick={handleSortKeys}
            className="inline-flex h-10 items-center rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-900 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            Sort keys
          </button>
          <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-gray-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setIndent(2)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                indent === 2
                  ? 'bg-white text-gray-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              2 spaces
            </button>
            <button
              type="button"
              onClick={() => setIndent(4)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                indent === 4
                  ? 'bg-white text-gray-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              4 spaces
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json,text/plain"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Import</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copy</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              showToast('Editor cleared', 'info');
            }}
            aria-label="Clear JSON editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-900 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-3 text-xs dark:border-gray-800">
          <div className="flex items-center gap-2">
            {analysis.valid ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span className="font-medium text-emerald-700 dark:text-emerald-400">Valid JSON</span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span className="font-medium text-amber-700 dark:text-amber-400">
                  {analysis.empty ? 'Empty input' : analysis.error}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono tabular-nums text-gray-500 dark:text-zinc-400">
            <span>{analysis.keys} keys</span>
            <span aria-hidden="true">·</span>
            <span>Depth {analysis.depth}</span>
            <span aria-hidden="true">·</span>
            <span>{analysis.bytes.toLocaleString()} bytes</span>
          </div>
        </div>

        <label htmlFor="omnikit-json-editor" className="sr-only">
          JSON Payload Input
        </label>
        <textarea
          id="omnikit-json-editor"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          rows={15}
          placeholder="Paste JSON here or click Import..."
          className="block w-full resize-y bg-transparent p-5 font-mono text-sm leading-relaxed text-gray-900 placeholder:text-gray-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-600"
        />
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-zinc-400">
        <span>Need sample data?</span>
        <button
          type="button"
          onClick={() => {
            setInput(SAMPLE_JSON);
            showToast('Sample JSON loaded', 'info');
          }}
          className="font-medium text-gray-900 underline underline-offset-4 hover:opacity-75 dark:text-zinc-200"
        >
          Load Artheid Studio sample payload
        </button>
      </div>
    </div>
  );
}
