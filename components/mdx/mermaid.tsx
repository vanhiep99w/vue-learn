'use client';

import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '_');
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState<string>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!resolvedTheme) return;
    let active = true;
    setFailed(false);
    void import('mermaid')
      .then(async ({ default: mermaid }) => {
        if (!active) return;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: resolvedTheme === 'dark' ? 'dark' : 'default',
        });
        const { svg } = await mermaid.render(`mermaid-${id}`, chart);
        if (active) setSvg(svg);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => { active = false; };
  }, [chart, id, resolvedTheme]);

  if (failed) return <pre aria-label="Không thể vẽ sơ đồ Mermaid">{chart}</pre>;
  if (!svg) return null;
  return <div className="my-4 overflow-x-auto" dangerouslySetInnerHTML={{ __html: svg }} />;
}
