import { Copy, RefreshCw, ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useToast } from '../ToastProvider';

function generateUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

async function computeDigest(algorithm: string, text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function CryptoTool() {
  const { showToast } = useToast();

  // UUID state
  const [uuidCount, setUuidCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>(() => Array.from({ length: 5 }, generateUuidV4));

  // Password state
  const [pwLength, setPwLength] = useState(20);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useDigits, setUseDigits] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState('');

  // Hash state
  const [hashInput, setHashInput] = useState('OmniKit by Artheid Studio');
  const [hashes, setHashes] = useState<Record<string, string>>({});

  const regenerateUuids = useCallback(
    (count = uuidCount) => {
      setUuids(Array.from({ length: count }, generateUuidV4));
    },
    [uuidCount]
  );

  const generatePassword = useCallback(() => {
    let charset = '';
    if (useUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (useDigits) charset += '0123456789';
    if (useSymbols) charset += '!@#$%^&*()-_=+[]{}|;:,.<>?';
    if (!charset) {
      charset = 'abcdefghijklmnopqrstuvwxyz0123456789';
    }
    const randomValues = new Uint32Array(pwLength);
    crypto.getRandomValues(randomValues);
    let out = '';
    for (let i = 0; i < pwLength; i++) {
      out += charset[randomValues[i] % charset.length];
    }
    setPassword(out);
  }, [pwLength, useUpper, useLower, useDigits, useSymbols]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      const algos = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
      const results = await Promise.all(
        algos.map(async (algo) => [algo, await computeDigest(algo, hashInput)] as const)
      );
      if (!cancelled) {
        setHashes(Object.fromEntries(results));
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [hashInput]);

  const poolSize =
    (useUpper ? 26 : 0) +
    (useLower ? 26 : 0) +
    (useDigits ? 10 : 0) +
    (useSymbols ? 26 : 0) || 36;
  const entropyBits = Math.round(pwLength * Math.log2(poolSize));

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied ${label}`, 'success');
    } catch {
      showToast('Unable to copy to clipboard', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* UUID Generator */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
                UUID v4 Batch
              </h3>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">
                Cryptographically random RFC-4122 identifiers
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                aria-label="UUID batch size"
                value={uuidCount}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setUuidCount(n);
                  regenerateUuids(n);
                }}
                className="h-9 rounded-xl border border-gray-200 bg-white px-2.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <option value={1}>1 UUID</option>
                <option value={5}>5 UUIDs</option>
                <option value={10}>10 UUIDs</option>
                <option value={20}>20 UUIDs</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  regenerateUuids();
                  showToast('Generated fresh UUID batch', 'info');
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gray-900 px-3 text-xs font-medium text-white transition-colors hover:bg-gray-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Regenerate</span>
              </button>
            </div>
          </div>

          <div className="mt-4 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {uuids.map((id) => (
              <div key={id} className="flex items-center justify-between gap-3 py-2.5">
                <code className="truncate font-mono text-xs tabular-nums text-gray-800 dark:text-zinc-200">
                  {id}
                </code>
                <button
                  type="button"
                  onClick={() => copyText(id, 'UUID')}
                  aria-label={`Copy ${id}`}
                  className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => copyText(uuids.join('\n'), 'all UUIDs')}
              className="text-xs font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900 dark:text-zinc-300 dark:hover:text-zinc-100"
            >
              Copy all ({uuids.length})
            </button>
          </div>
        </div>

        {/* Password Generator */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
                High-Entropy Password
              </h3>
              <p className="mt-0.5 font-mono text-xs tabular-nums text-gray-500 dark:text-zinc-400">
                {entropyBits} bits estimated entropy
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{entropyBits >= 80 ? 'Strong' : entropyBits >= 56 ? 'Moderate' : 'Basic'}</span>
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-gray-800 dark:bg-zinc-950">
            <code className="min-w-0 flex-1 break-all font-mono text-sm text-gray-900 dark:text-zinc-100">
              {password}
            </code>
            <button
              type="button"
              onClick={() => copyText(password, 'password')}
              aria-label="Copy password"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                generatePassword();
                showToast('Generated new password', 'info');
              }}
              aria-label="Generate new password"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-white transition-colors hover:bg-gray-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-gray-700 dark:text-zinc-300">
                <label htmlFor="pw-length">Length</label>
                <span className="font-mono tabular-nums">{pwLength} characters</span>
              </div>
              <input
                id="pw-length"
                type="range"
                min={8}
                max={64}
                value={pwLength}
                onChange={(e) => setPwLength(Number(e.target.value))}
                className="mt-2 w-full accent-gray-900 dark:accent-zinc-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { label: 'Uppercase (A–Z)', checked: useUpper, toggle: () => setUseUpper((v) => !v) },
                { label: 'Lowercase (a–z)', checked: useLower, toggle: () => setUseLower((v) => !v) },
                { label: 'Numbers (0–9)', checked: useDigits, toggle: () => setUseDigits((v) => !v) },
                { label: 'Symbols (!@#...)', checked: useSymbols, toggle: () => setUseSymbols((v) => !v) },
              ].map((opt) => (
                <label
                  key={opt.label}
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-gray-200 px-3 py-2.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:text-zinc-300 dark:hover:bg-zinc-800/60"
                >
                  <input
                    type="checkbox"
                    checked={opt.checked}
                    onChange={opt.toggle}
                    className="h-4 w-4 rounded accent-gray-900 dark:accent-zinc-100"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SHA Digest Lab */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
        <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
          Cryptographic Hash Digests
        </h3>
        <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">
          Computed natively via SubtleCrypto without sending input over any network.
        </p>

        <label htmlFor="hash-input" className="sr-only">
          Input text to hash
        </label>
        <textarea
          id="hash-input"
          rows={3}
          value={hashInput}
          onChange={(e) => setHashInput(e.target.value)}
          placeholder="Type or paste any text to compute SHA digests..."
          className="mt-4 block w-full rounded-xl border border-gray-200 bg-transparent p-3.5 font-mono text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
        />

        <div className="mt-4 divide-y divide-gray-200 border-t border-gray-200 dark:divide-gray-800 dark:border-gray-800">
          {['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'].map((algo) => (
            <div key={algo} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="w-24 shrink-0 font-mono text-xs font-semibold text-gray-500 dark:text-zinc-400">
                {algo}
              </span>
              <code className="min-w-0 flex-1 break-all font-mono text-xs text-gray-900 dark:text-zinc-200">
                {hashes[algo] ?? 'Computing...'}
              </code>
              <button
                type="button"
                onClick={() => hashes[algo] && copyText(hashes[algo], algo)}
                className="inline-flex h-8 items-center gap-1.5 self-start rounded-lg border border-gray-200 px-2.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 sm:self-auto dark:border-gray-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
