'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut, X } from 'lucide-react';

interface MermaidDiagramProps {
  chart: string;
  title?: string;
}

export default function MermaidDiagram({
  chart,
  title = 'Architecture Diagram',
}: MermaidDiagramProps) {
  const reactId = useId();
  const safeId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Inline compact viewer state
  const [inlineZoom, setInlineZoom] = useState(0.55);
  const [inlinePan, setInlinePan] = useState({ x: 0, y: 0 });

  // Fullscreen viewer state
  const [fullZoom, setFullZoom] = useState(0.95);
  const [fullPan, setFullPan] = useState({ x: 0, y: 0 });

  const draggingRef = useRef<{
    active: boolean;
    mode: 'inline' | 'full';
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    active: false,
    mode: 'inline',
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          securityLevel: 'loose',
          fontFamily: 'var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif',
          themeVariables: {
            fontSize: '12px',
            lineColor: '#7d7569',
            textColor: '#171717',
            clusterBkg: '#efeae2',
            clusterBorder: 'rgba(23, 23, 23, 0.14)',
            edgeLabelBackground: 'rgba(247, 244, 239, 0.92)',
          },
          flowchart: {
            curve: 'basis',
            nodeSpacing: 36,
            rankSpacing: 48,
            padding: 16,
            useMaxWidth: false,
          },
        });

        const { svg } = await mermaid.render(safeId, chart);
        if (!cancelled) {
          const defs = `
            <defs>
              <filter id="${safeId}-neu" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="-4" dy="-4" stdDeviation="4" flood-color="#ffffff" flood-opacity="0.92" result="light" />
                <feDropShadow dx="5" dy="6" stdDeviation="5" flood-color="#2b251c" flood-opacity="0.16" result="dark" />
                <feMerge>
                  <feMergeNode in="dark" />
                  <feMergeNode in="light" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="${safeId}-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f4f7fa" />
                <stop offset="100%" stop-color="#d6e2ec" />
              </linearGradient>
              <linearGradient id="${safeId}-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fbf6ec" />
                <stop offset="100%" stop-color="#ebd7b7" />
              </linearGradient>
              <linearGradient id="${safeId}-mint" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f1f7f3" />
                <stop offset="100%" stop-color="#cfe3d6" />
              </linearGradient>
              <linearGradient id="${safeId}-rose" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fdf2f0" />
                <stop offset="100%" stop-color="#f0cec8" />
              </linearGradient>
              <linearGradient id="${safeId}-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f4f2f8" />
                <stop offset="100%" stop-color="#dad4e6" />
              </linearGradient>
              <linearGradient id="${safeId}-neutral" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#e8e2d8" />
              </linearGradient>
            </defs>
          `;
          const enhancedSvg = svg.replace(/(<svg[^>]*>)/i, `$1${defs}`);
          setSvgContent(enhancedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to render diagram');
        }
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [chart, safeId]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  const handlePointerDown = useCallback(
    (mode: 'inline' | 'full', e: React.PointerEvent<HTMLDivElement>) => {
      // Do not hijack clicks on links/nodes
      if ((e.target as HTMLElement).closest('a')) return;
      const pan = mode === 'inline' ? inlinePan : fullPan;
      draggingRef.current = {
        active: true,
        mode,
        startX: e.clientX,
        startY: e.clientY,
        origX: pan.x,
        origY: pan.y,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [inlinePan, fullPan],
  );

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    const dy = e.clientY - draggingRef.current.startY;
    const next = {
      x: draggingRef.current.origX + dx,
      y: draggingRef.current.origY + dy,
    };
    if (draggingRef.current.mode === 'inline') {
      setInlinePan(next);
    } else {
      setFullPan(next);
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    draggingRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }, []);

  const resetInline = () => {
    setInlineZoom(0.55);
    setInlinePan({ x: 0, y: 0 });
  };

  const resetFull = () => {
    setFullZoom(0.95);
    setFullPan({ x: 0, y: 0 });
  };

  if (error) {
    return (
      <div className="rounded-2xl border border-[#171717]/12 bg-white/60 p-5 font-mono text-xs text-[#171717]/70">
        Unable to render architecture diagram: {error}
      </div>
    );
  }

  return (
    <>
      <style>{`
        .mercy-mermaid-canvas svg {
          height: auto !important;
          max-width: none !important;
          overflow: visible !important;
        }
        /* High-specificity overrides to beat Mermaid's inline #id classDef styles */
        .mercy-mermaid-canvas #${safeId} .node {
          filter: url(#${safeId}-neu);
        }
        .mercy-mermaid-canvas #${safeId} .node rect,
        .mercy-mermaid-canvas #${safeId} .node polygon,
        .mercy-mermaid-canvas #${safeId} .node path {
          rx: 12px !important;
          ry: 12px !important;
        }
        .mercy-mermaid-canvas #${safeId} .node .label-container {
          fill: url(#${safeId}-neutral) !important;
          stroke: rgba(255, 255, 255, 0.85) !important;
          stroke-width: 1.25px !important;
        }
        .mercy-mermaid-canvas #${safeId} .toneBlue > .label-container {
          fill: url(#${safeId}-blue) !important;
          stroke: rgba(255, 255, 255, 0.85) !important;
        }
        .mercy-mermaid-canvas #${safeId} .toneAmber > .label-container {
          fill: url(#${safeId}-amber) !important;
          stroke: rgba(255, 255, 255, 0.85) !important;
        }
        .mercy-mermaid-canvas #${safeId} .toneMint > .label-container {
          fill: url(#${safeId}-mint) !important;
          stroke: rgba(255, 255, 255, 0.85) !important;
        }
        .mercy-mermaid-canvas #${safeId} .toneRose > .label-container {
          fill: url(#${safeId}-rose) !important;
          stroke: rgba(255, 255, 255, 0.85) !important;
        }
        .mercy-mermaid-canvas #${safeId} .toneIndigo > .label-container {
          fill: url(#${safeId}-indigo) !important;
          stroke: rgba(255, 255, 255, 0.9) !important;
        }
        /* Neumorphic soft-bevel subgraph containers */
        .mercy-mermaid-canvas #${safeId} .cluster rect {
          rx: 18px !important;
          ry: 18px !important;
          stroke-width: 1px !important;
          filter: drop-shadow(-3px -3px 6px rgba(255, 255, 255, 0.75))
                  drop-shadow(4px 5px 12px rgba(43, 37, 28, 0.08));
        }
        /* Slate Sky subgraphs */
        .mercy-mermaid-canvas #${safeId} [id*="group_runtime_core"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_python_sdk"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_workflow_definition"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_memory_interface"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_workspace"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_project_workspace"] > rect {
          fill: rgba(214, 226, 236, 0.52) !important;
          stroke: rgba(98, 125, 148, 0.28) !important;
        }
        /* Warm Sand subgraphs */
        .mercy-mermaid-canvas #${safeId} [id*="group_adapters_storage"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_trace_processing"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_control_plane"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_memory_processing"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_editing"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_backend_generation"] > rect {
          fill: rgba(235, 215, 183, 0.52) !important;
          stroke: rgba(168, 133, 82, 0.28) !important;
        }
        /* Muted Sage subgraphs */
        .mercy-mermaid-canvas #${safeId} [id*="group_api_sdk"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_api_backend"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_scheduling_and_execution"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_persistence"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_cover_images"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_live_backend"] > rect {
          fill: rgba(207, 227, 214, 0.52) !important;
          stroke: rgba(96, 138, 112, 0.28) !important;
        }
        /* Soft Coral subgraphs */
        .mercy-mermaid-canvas #${safeId} [id*="group_dashboard"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_dashboard_ui"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_operations_dashboard"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_retrieval"] > rect,
        .mercy-mermaid-canvas #${safeId} [id*="group_publishing"] > rect {
          fill: rgba(240, 206, 200, 0.52) !important;
          stroke: rgba(186, 112, 102, 0.28) !important;
        }
        /* Warm Stone-Lavender subgraphs */
        .mercy-mermaid-canvas #${safeId} [id*="group_data_auth"] > rect {
          fill: rgba(218, 212, 230, 0.52) !important;
          stroke: rgba(124, 112, 150, 0.28) !important;
        }
        .mercy-mermaid-canvas #${safeId} .cluster-label .nodeLabel {
          font-family: var(--font-plex-mono), ui-monospace, monospace !important;
          font-size: 10.5px !important;
          font-weight: 500 !important;
          letter-spacing: 0.12em !important;
          text-transform: uppercase !important;
          color: rgba(23, 23, 23, 0.55) !important;
        }
        .mercy-mermaid-canvas #${safeId} .node .nodeLabel {
          font-size: 11.5px !important;
          font-weight: 600 !important;
          line-height: 1.4 !important;
          color: #171717 !important;
        }
        .mercy-mermaid-canvas #${safeId} .edgePath .path {
          stroke: #857b6f !important;
          stroke-width: 1.35px !important;
        }
        .mercy-mermaid-canvas #${safeId} .edgeLabel {
          font-family: var(--font-plex-mono), ui-monospace, monospace !important;
          font-size: 9.5px !important;
          color: #575047 !important;
        }
        .mercy-mermaid-canvas #${safeId} .edgeLabel rect {
          fill: rgba(247, 244, 239, 0.92) !important;
          rx: 4px;
        }
        .mercy-mermaid-canvas #${safeId} a:hover .node {
          transform: translateY(-1px);
        }
      `}</style>

      {/* Compact inline preview box */}
      <div className="mt-7 overflow-hidden rounded-2xl border border-[#171717]/10 bg-[#f7f4ef] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/10 bg-white/70 px-4 py-2.5 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#fc8a7d]" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]/65">
              {title}
            </span>
            <span className="hidden font-mono text-[10px] text-[#171717]/40 sm:inline">
              · Drag to pan · Click node for source
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setInlineZoom((z) => Math.max(0.25, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out diagram"
              className="rounded-md p-1.5 text-[#171717]/65 transition-colors hover:bg-[#171717]/8 hover:text-[#171717]"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[3.2rem] text-center font-mono text-[10px] text-[#171717]/60">
              {Math.round(inlineZoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setInlineZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in diagram"
              className="rounded-md p-1.5 text-[#171717]/65 transition-colors hover:bg-[#171717]/8 hover:text-[#171717]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetInline}
              aria-label="Reset diagram view"
              className="rounded-md p-1.5 text-[#171717]/65 transition-colors hover:bg-[#171717]/8 hover:text-[#171717]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0ece6] transition-colors hover:bg-[#171717]/85"
            >
              <Maximize2 className="h-3 w-3 text-[#fc8a7d]" />
              <span>Full Screen</span>
            </button>
          </div>
        </div>

        <div
          onPointerDown={(e) => handlePointerDown('inline', e)}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onDoubleClick={() => setIsFullscreen(true)}
          className="relative h-[340px] w-full cursor-grab overflow-hidden select-none active:cursor-grabbing sm:h-[380px]"
        >
          {!svgContent ? (
            <div className="flex h-full items-center justify-center font-mono text-xs text-[#171717]/45">
              Rendering architecture diagram...
            </div>
          ) : isFullscreen ? (
            <div className="flex h-full items-center justify-center font-mono text-xs text-[#171717]/45">
              Viewing in full screen...
            </div>
          ) : (
            <div
              className="mercy-mermaid-canvas flex h-full w-full items-start justify-center p-6"
              style={{
                transform: `translate(${inlinePan.x}px, ${inlinePan.y}px) scale(${inlineZoom})`,
                transformOrigin: 'top center',
              }}
              dangerouslySetInnerHTML={{ __html: svgContent }}
            />
          )}
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full screen view`}
          className="fixed inset-0 z-50 flex flex-col bg-[#f7f4ef]/98 backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/10 bg-white/80 px-5 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#fc8a7d]" aria-hidden="true" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#171717]">
                {title}
              </span>
              <span className="hidden font-mono text-[11px] text-[#171717]/45 sm:inline">
                · Drag to pan · Scroll to zoom · Click node to open file on GitHub
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFullZoom((z) => Math.max(0.3, +(z - 0.15).toFixed(2)))}
                aria-label="Zoom out"
                className="rounded-lg border border-[#171717]/10 bg-white p-2 text-[#171717]/70 transition-colors hover:bg-[#171717]/5 hover:text-[#171717]"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[3.5rem] text-center font-mono text-xs text-[#171717]/70">
                {Math.round(fullZoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setFullZoom((z) => Math.min(2.5, +(z + 0.15).toFixed(2)))}
                aria-label="Zoom in"
                className="rounded-lg border border-[#171717]/10 bg-white p-2 text-[#171717]/70 transition-colors hover:bg-[#171717]/5 hover:text-[#171717]"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={resetFull}
                aria-label="Reset view"
                className="rounded-lg border border-[#171717]/10 bg-white p-2 text-[#171717]/70 transition-colors hover:bg-[#171717]/5 hover:text-[#171717]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0ece6] transition-colors hover:bg-[#171717]/85"
              >
                <Minimize2 className="h-3.5 w-3.5 text-[#fc8a7d]" />
                <span className="hidden sm:inline">Exit Full Screen</span>
                <X className="h-3.5 w-3.5 sm:hidden" />
              </button>
            </div>
          </div>

          <div
            onPointerDown={(e) => handlePointerDown('full', e)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onWheel={(e) => {
              e.preventDefault();
              const delta = e.deltaY > 0 ? -0.08 : 0.08;
              setFullZoom((z) => Math.min(2.5, Math.max(0.3, +(z + delta).toFixed(2))));
            }}
            className="relative flex-1 cursor-grab overflow-hidden select-none active:cursor-grabbing"
          >
            <div
              className="mercy-mermaid-canvas flex h-full w-full items-start justify-center p-10"
              style={{
                transform: `translate(${fullPan.x}px, ${fullPan.y}px) scale(${fullZoom})`,
                transformOrigin: 'top center',
              }}
              dangerouslySetInnerHTML={{ __html: svgContent }}
            />
          </div>
        </div>
      )}
    </>
  );
}
