import { AlertCircle, CheckCircle2, Copy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useToast } from '../ToastProvider';

type EncoderMode = 'base64' | 'url' | 'jwt';

const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhcnRoZWlkX3VzZXJfMDEiLCJpc3MiOiJPbW5pS2l0IiwiYXVkIjoiUGxleUFwcCIsImlhdCI6MTc2NTAyMDAwMCwiZXhwIjoxODk5OTk5OTk5fQ.signature_placeholder_client_inspection';

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeUtf8Base64(b64: string): string {
  const normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function EncoderTool() {
  const { showToast } = useToast();
  const [mode, setMode] = useState<EncoderMode>('base64');
  const [plainText, setPlainText] = useState('OmniKit · Artheid Studio — Client-side utility platform');
  const [encodedText, setEncodedText] = useState(() =>
    encodeUtf8Base64('OmniKit · Artheid Studio — Client-side utility platform')
  );
  const [jwtToken, setJwtToken] = useState(SAMPLE_JWT);

  const handleModeChange = (next: EncoderMode) => {
    setMode(next);
    if (next === 'url') {
      setEncodedText(encodeURIComponent(plainText));
    } else if (next === 'base64') {
      setEncodedText(encodeUtf8Base64(plainText));
    }
  };

  const handlePlainChange = (value: string) => {
    setPlainText(value);
    try {
      setEncodedText(mode === 'base64' ? encodeUtf8Base64(value) : encodeURIComponent(value));
    } catch {
      setEncodedText('');
    }
  };

  const handleEncodedChange = (value: string) => {
    setEncodedText(value);
    try {
      setPlainText(mode === 'base64' ? decodeUtf8Base64(value.trim()) : decodeURIComponent(value));
    } catch {
      // Keep raw input while user is mid-edit
    }
  };

  const jwtDecoded = useMemo(() => {
    const parts = jwtToken.trim().split('.');
    if (parts.length < 2) {
      return { valid: false, error: 'A JWT requires at least header and payload segments separated by periods.' };
    }
    try {
      const header = JSON.parse(decodeUtf8Base64(parts[0]));
      const payload = JSON.parse(decodeUtf8Base64(parts[1]));
      const exp = typeof payload.exp === 'number' ? payload.exp : null;
      const iat = typeof payload.iat === 'number' ? payload.iat : null;
      const nowSec = Math.floor(Date.now() / 1000);
      const isExpired = exp !== null ? exp < nowSec : null;
      return {
        valid: true,
        header: JSON.stringify(header, null, 2),
        payload: JSON.stringify(payload, null, 2),
        signature: parts[2] ?? '',
        expDate: exp ? new Date(exp * 1000).toISOString() : null,
        iatDate: iat ? new Date(iat * 1000).toISOString() : null,
        isExpired,
      };
    } catch {
      return { valid: false, error: 'Unable to Base64URL-decode or parse JSON in JWT segments.' };
    }
  }, [jwtToken]);

  const copyValue = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Copied ${label}`, 'success');
    } catch {
      showToast('Unable to copy to clipboard', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="inline-flex rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-gray-800 dark:bg-zinc-900">
        {[
          { id: 'base64' as const, label: 'Base64 (UTF-8)' },
          { id: 'url' as const, label: 'URL Component' },
          { id: 'jwt' as const, label: 'JWT Inspector' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleModeChange(tab.id)}
            className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === tab.id
                ? 'bg-white text-gray-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode !== 'jwt' ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
            <div className="flex items-center justify-between">
              <label htmlFor="plain-input" className="text-xs font-semibold text-gray-700 dark:text-zinc-300">
                Decoded Plain Text
              </label>
              <button
                type="button"
                onClick={() => copyValue(plainText, 'decoded text')}
                className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>
            <textarea
              id="plain-input"
              rows={9}
              value={plainText}
              onChange={(e) => handlePlainChange(e.target.value)}
              className="mt-3 block w-full rounded-xl border border-gray-200 bg-transparent p-3.5 font-mono text-sm text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
            />
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
            <div className="flex items-center justify-between">
              <label htmlFor="encoded-input" className="text-xs font-semibold text-gray-700 dark:text-zinc-300">
                {mode === 'base64' ? 'Base64 Output' : 'URL-Encoded Output'}
              </label>
              <button
                type="button"
                onClick={() => copyValue(encodedText, mode === 'base64' ? 'Base64' : 'URL output')}
                className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>
            <textarea
              id="encoded-input"
              rows={9}
              value={encodedText}
              onChange={(e) => handleEncodedChange(e.target.value)}
              className="mt-3 block w-full rounded-xl border border-gray-200 bg-transparent p-3.5 font-mono text-sm text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
            <div className="flex items-center justify-between">
              <label htmlFor="jwt-input" className="text-xs font-semibold text-gray-700 dark:text-zinc-300">
                Encoded JWT String
              </label>
              <button
                type="button"
                onClick={() => {
                  setJwtToken(SAMPLE_JWT);
                  showToast('Sample JWT restored', 'info');
                }}
                className="text-xs font-medium text-gray-600 underline underline-offset-4 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Load sample token
              </button>
            </div>
            <textarea
              id="jwt-input"
              rows={4}
              value={jwtToken}
              onChange={(e) => setJwtToken(e.target.value)}
              spellCheck={false}
              className="mt-3 block w-full rounded-xl border border-gray-200 bg-transparent p-3.5 font-mono text-xs leading-relaxed text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
            />
          </div>

          {jwtDecoded.valid ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-semibold text-gray-900 dark:text-zinc-100">
                    Decoded Header
                  </h4>
                  <button
                    type="button"
                    onClick={() => copyValue(jwtDecoded.header ?? '', 'JWT header')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-gray-50 p-4 font-mono text-xs text-gray-900 dark:bg-zinc-950 dark:text-zinc-200">
                  {jwtDecoded.header}
                </pre>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-gray-900 dark:text-zinc-100">
                    Decoded Payload
                  </h4>
                  {jwtDecoded.isExpired !== null && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        jwtDecoded.isExpired
                          ? 'text-red-700 dark:text-red-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {jwtDecoded.isExpired ? (
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{jwtDecoded.isExpired ? 'Expired claim' : 'Active timeframe'}</span>
                    </span>
                  )}
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-gray-50 p-4 font-mono text-xs text-gray-900 dark:bg-zinc-950 dark:text-zinc-200">
                  {jwtDecoded.payload}
                </pre>
                {(jwtDecoded.iatDate || jwtDecoded.expDate) && (
                  <div className="mt-3 space-y-1 font-mono text-xs tabular-nums text-gray-500 dark:text-zinc-400">
                    {jwtDecoded.iatDate && <p>Issued: {jwtDecoded.iatDate}</p>}
                    {jwtDecoded.expDate && <p>Expires: {jwtDecoded.expDate}</p>}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{jwtDecoded.error}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
