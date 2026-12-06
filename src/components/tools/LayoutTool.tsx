import { Copy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useToast } from '../ToastProvider';

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function LayoutTool() {
  const { showToast } = useToast();
  const [basePx, setBasePx] = useState(16);
  const [pxValue, setPxValue] = useState(24);
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);

  const remValue = useMemo(() => {
    const safeBase = basePx > 0 ? basePx : 16;
    return Number((pxValue / safeBase).toFixed(4));
  }, [pxValue, basePx]);

  const ratio = useMemo(() => {
    if (width <= 0 || height <= 0) return '1 : 1';
    const d = gcd(width, height);
    return `${Math.round(width / d)} : ${Math.round(height / d)}`;
  }, [width, height]);

  const applyPresetRatio = (rw: number, rh: number) => {
    const nextHeight = Math.round((width * rh) / rw);
    setHeight(nextHeight);
    showToast(`Locked to ${rw}:${rh} proportion`, 'info');
  };

  const copyCss = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}`, 'success', text);
    } catch {
      showToast('Unable to copy', 'error');
    }
  };

  const scaleValues = [12, 14, 16, 18, 20, 24, 32, 48];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* PX <-> REM Converter */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
            Pixels & REM Converter
          </h3>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">
            Scale fluid typography and spacing from your root font size.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="base-px" className="block text-xs font-medium text-gray-600 dark:text-zinc-400">
                Root Size (px)
              </label>
              <input
                id="base-px"
                type="number"
                min={8}
                max={32}
                value={basePx}
                onChange={(e) => setBasePx(Number(e.target.value) || 16)}
                className="mt-1.5 h-10 w-full rounded-xl border border-gray-200 bg-transparent px-3 font-mono text-sm tabular-nums text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
              />
            </div>

            <div>
              <label htmlFor="px-input" className="block text-xs font-medium text-gray-600 dark:text-zinc-400">
                Pixels (px)
              </label>
              <input
                id="px-input"
                type="number"
                value={pxValue}
                onChange={(e) => setPxValue(Number(e.target.value) || 0)}
                className="mt-1.5 h-10 w-full rounded-xl border border-gray-200 bg-transparent px-3 font-mono text-sm tabular-nums text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-gray-600 dark:text-zinc-400">
                Computed (rem)
              </span>
              <button
                type="button"
                onClick={() => copyCss(`${remValue}rem`, 'rem value')}
                className="mt-1.5 flex h-10 w-full items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3 font-mono text-sm font-semibold tabular-nums text-gray-900 transition-colors hover:bg-gray-100 dark:border-gray-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                <span>{remValue}rem</span>
                <Copy className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gray-200 bg-gray-50 text-gray-500 dark:border-gray-800 dark:bg-zinc-950 dark:text-zinc-400">
                <tr>
                  <th className="px-4 py-2 font-medium">Pixels</th>
                  <th className="px-4 py-2 font-medium">REM</th>
                  <th className="px-4 py-2 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {scaleValues.map((px) => {
                  const rem = `${Number((px / (basePx || 16)).toFixed(3))}rem`;
                  return (
                    <tr key={px} className="hover:bg-gray-50/70 dark:hover:bg-zinc-800/40">
                      <td className="px-4 py-2 font-mono tabular-nums text-gray-900 dark:text-zinc-100">
                        {px}px
                      </td>
                      <td className="px-4 py-2 font-mono tabular-nums text-gray-600 dark:text-zinc-300">
                        {rem}
                      </td>
                      <td className="px-4 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => copyCss(rem, `${px}px in rem`)}
                          className="font-medium text-gray-700 hover:text-gray-900 dark:text-zinc-300 dark:hover:text-zinc-100"
                        >
                          Copy
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Aspect Ratio Calculator */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
                Aspect Ratio Calculator
              </h3>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">
                Compute simplified display ratios and CSS `aspect-ratio` rules.
              </p>
            </div>
            <span className="font-mono text-lg font-bold tabular-nums text-gray-900 dark:text-zinc-100">
              {ratio}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="ar-width" className="block text-xs font-medium text-gray-600 dark:text-zinc-400">
                Width (px)
              </label>
              <input
                id="ar-width"
                type="number"
                min={1}
                value={width}
                onChange={(e) => setWidth(Number(e.target.value) || 1)}
                className="mt-1.5 h-10 w-full rounded-xl border border-gray-200 bg-transparent px-3 font-mono text-sm tabular-nums text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
              />
            </div>

            <div>
              <label htmlFor="ar-height" className="block text-xs font-medium text-gray-600 dark:text-zinc-400">
                Height (px)
              </label>
              <input
                id="ar-height"
                type="number"
                min={1}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value) || 1)}
                className="mt-1.5 h-10 w-full rounded-xl border border-gray-200 bg-transparent px-3 font-mono text-sm tabular-nums text-gray-900 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:focus:border-zinc-300"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              [16, 9],
              [4, 3],
              [3, 2],
              [1, 1],
              [9, 16],
              [21, 9],
            ].map(([rw, rh]) => (
              <button
                key={`${rw}:${rh}`}
                type="button"
                onClick={() => applyPresetRatio(rw, rh)}
                className="rounded-lg border border-gray-200 px-3 py-1.5 font-mono text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {rw}:{rh}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-zinc-950">
            <div
              className="flex max-h-44 max-w-full items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-3 font-mono text-xs tabular-nums text-gray-700 shadow-sm dark:border-gray-700 dark:bg-zinc-900 dark:text-zinc-200"
              style={{
                aspectRatio: `${width} / ${height}`,
                width: width >= height ? '220px' : 'auto',
                height: height > width ? '160px' : 'auto',
              }}
            >
              {width} × {height}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs">
            <code className="font-mono text-gray-600 dark:text-zinc-400">
              aspect-ratio: {ratio.replace(' : ', ' / ')};
            </code>
            <button
              type="button"
              onClick={() => copyCss(`aspect-ratio: ${ratio.replace(' : ', ' / ')};`, 'CSS aspect-ratio')}
              className="font-medium text-gray-900 underline underline-offset-4 hover:opacity-75 dark:text-zinc-100"
            >
              Copy CSS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
