import { ArrowLeftRight, CheckCircle2, Copy, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useToast } from '../ToastProvider';

function normalizeHex(raw: string): string | null {
  const cleaned = raw.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return '#' + cleaned.toUpperCase();
  }
  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function relativeLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(hexA: string, hexB: string): number {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const l1 = relativeLuminance(r1, g1, b1);
  const l2 = relativeLuminance(r2, g2, b2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function mixColor(hexA: string, hexB: string, weight: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(r1 * (1 - weight) + r2 * weight);
  const g = Math.round(g1 * (1 - weight) + g2 * weight);
  const b = Math.round(b1 * (1 - weight) + b2 * weight);
  return (
    '#' +
    [r, g, b]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function ColorTool() {
  const { showToast } = useToast();
  const [fgInput, setFgInput] = useState('#111827');
  const [bgInput, setBgInput] = useState('#F9FAFB');

  const fgHex = normalizeHex(fgInput) ?? '#111827';
  const bgHex = normalizeHex(bgInput) ?? '#F9FAFB';

  const metrics = useMemo(() => {
    const [r, g, b] = hexToRgb(fgHex);
    const [h, s, l] = rgbToHsl(r, g, b);
    const ratio = contrastRatio(fgHex, bgHex);
    return {
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${h}, ${s}%, ${l}%)`,
      ratio,
      aaNormal: ratio >= 4.5,
      aaaNormal: ratio >= 7,
      aaLarge: ratio >= 3,
      aaaLarge: ratio >= 4.5,
    };
  }, [fgHex, bgHex]);

  const scale = useMemo(() => {
    const stops = [
      { label: '50', color: mixColor(fgHex, '#FFFFFF', 0.92) },
      { label: '100', color: mixColor(fgHex, '#FFFFFF', 0.84) },
      { label: '200', color: mixColor(fgHex, '#FFFFFF', 0.68) },
      { label: '300', color: mixColor(fgHex, '#FFFFFF', 0.48) },
      { label: '400', color: mixColor(fgHex, '#FFFFFF', 0.24) },
      { label: '500', color: fgHex },
      { label: '600', color: mixColor(fgHex, '#09090B', 0.18) },
      { label: '700', color: mixColor(fgHex, '#09090B', 0.36) },
      { label: '800', color: mixColor(fgHex, '#09090B', 0.56) },
      { label: '900', color: mixColor(fgHex, '#09090B', 0.74) },
      { label: '950', color: mixColor(fgHex, '#09090B', 0.86) },
    ];
    return stops;
  }, [fgHex]);

  const copyValue = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Copied ${label}`, 'success', val);
    } catch {
      showToast('Unable to copy to clipboard', 'error');
    }
  };

  const swapColors = () => {
    setFgInput(bgHex);
    setBgInput(fgHex);
    showToast('Swapped foreground and background', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
              Color Tokens
            </h3>
            <button
              type="button"
              onClick={swapColors}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-gray-200 px-3 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Swap</span>
            </button>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <label htmlFor="fg-hex" className="block text-xs font-medium text-gray-600 dark:text-zinc-400">
                Foreground / Ink Color
              </label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="color"
                  aria-label="Foreground color picker"
                  value={fgHex}
                  onChange={(e) => setFgInput(e.target.value.toUpperCase())}
                  className="h-11 w-14 cursor-pointer rounded-xl border border-gray-200 bg-transparent p-1 dark:border-gray-800"
                />
                <input
                  id="fg-hex"
                  type="text"
                  value={fgInput}
                  onChange={(e) => setFgInput(e.target.value)}
                  className="h-11 flex-1 rounded-xl border border-gray-200 bg-transparent px-3.5 font-mono text-sm text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
                />
              </div>
            </div>

            <div>
              <label htmlFor="bg-hex" className="block text-xs font-medium text-gray-600 dark:text-zinc-400">
                Background / Surface Color
              </label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="color"
                  aria-label="Background color picker"
                  value={bgHex}
                  onChange={(e) => setBgInput(e.target.value.toUpperCase())}
                  className="h-11 w-14 cursor-pointer rounded-xl border border-gray-200 bg-transparent p-1 dark:border-gray-800"
                />
                <input
                  id="bg-hex"
                  type="text"
                  value={bgInput}
                  onChange={(e) => setBgInput(e.target.value)}
                  className="h-11 flex-1 rounded-xl border border-gray-200 bg-transparent px-3.5 font-mono text-sm text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
                />
              </div>
            </div>

            <div className="divide-y divide-gray-200 border-t border-gray-200 pt-2 dark:divide-gray-800 dark:border-gray-800">
              {[
                { label: 'HEX', value: fgHex },
                { label: 'RGB', value: metrics.rgb },
                { label: 'HSL', value: metrics.hsl },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-gray-500 dark:text-zinc-400">{row.label}</span>
                  <button
                    type="button"
                    onClick={() => copyValue(row.value, row.label)}
                    className="inline-flex items-center gap-2 font-mono text-xs text-gray-900 transition-opacity hover:opacity-75 dark:text-zinc-100"
                  >
                    <span>{row.value}</span>
                    <Copy className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
              WCAG Contrast Audit
            </h3>
            <span className="font-mono text-2xl font-bold tabular-nums text-gray-900 dark:text-zinc-100">
              {metrics.ratio.toFixed(2)} : 1
            </span>
          </div>

          <div
            className="mt-5 rounded-xl border border-gray-200 p-6 transition-colors dark:border-gray-800"
            style={{ backgroundColor: bgHex, color: fgHex }}
          >
            <p className="font-display text-xl font-semibold">Artheid Studio Typography Specimen</p>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Minimalist interfaces rely on deliberate luminance contrast so every control remains legible across bright daylight and low-light studio environments.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {[
              { label: 'Normal Text AA (4.5:1)', pass: metrics.aaNormal },
              { label: 'Normal Text AAA (7.0:1)', pass: metrics.aaaNormal },
              { label: 'Large Text AA (3.0:1)', pass: metrics.aaLarge },
              { label: 'Large Text AAA (4.5:1)', pass: metrics.aaaLarge },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 border-b border-gray-200 py-2.5 dark:border-gray-800"
              >
                <span className="text-xs text-gray-600 dark:text-zinc-400">{item.label}</span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                    item.pass
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {item.pass ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{item.pass ? 'Pass' : 'Fail'}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
              11-Step Tonal Scale
            </h3>
            <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">
              Click any swatch to copy its HEX value for CSS or Tailwind configuration.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              copyValue(
                scale.map((s) => `--color-brand-${s.label}: ${s.color};`).join('\n'),
                'CSS variables'
              )
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-gray-200 px-3 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy CSS variables</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-11">
          {scale.map((swatch) => (
            <button
              key={swatch.label}
              type="button"
              onClick={() => copyValue(swatch.color, `Shade ${swatch.label}`)}
              className="group text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 dark:focus-visible:outline-zinc-100"
            >
              <div
                className="h-14 w-full rounded-xl border border-gray-200/80 shadow-sm dark:border-gray-800"
                style={{ backgroundColor: swatch.color }}
              />
              <div className="mt-1.5 px-0.5">
                <p className="font-mono text-xs font-medium tabular-nums text-gray-900 dark:text-zinc-100">
                  {swatch.label}
                </p>
                <p className="font-mono text-[11px] tabular-nums text-gray-500 dark:text-zinc-400">
                  {swatch.color}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
