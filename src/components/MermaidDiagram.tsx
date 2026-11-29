import { useEffect, useId, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const { mode } = useTheme();
  const rawId = useId();
  const safeId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          theme: mode === 'dark' ? 'dark' : 'default',
          securityLevel: 'strict',
          fontFamily: 'Inter, system-ui, sans-serif',
        });
        const { svg: renderedSvg } = await mermaid.render(safeId, chart);
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      }
    }

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, mode, safeId]);

  if (error) {
    return (
      <pre className="overflow-x-auto rounded-xl border border-border bg-[var(--code-bg)] p-4 font-mono text-xs text-text">
        <code>{chart}</code>
      </pre>
    );
  }

  if (!svg) {
    return (
      <div className="rounded-xl border border-border bg-[var(--code-bg)] p-4 text-xs text-muted">
        Loading architecture diagram…
      </div>
    );
  }

  return (
    <div
      className="overflow-x-auto rounded-xl border border-border bg-[var(--code-bg)] p-4 [&_svg]:mx-auto [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
