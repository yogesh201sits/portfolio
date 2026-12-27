'use client';

import { useState, type ReactNode } from 'react';
import { BookOpen, Check, ChevronDown, Copy, ExternalLink } from 'lucide-react';
import type { TechnicalNote } from '@/lib/projects';

interface TechnicalNotesProps {
  notes: TechnicalNote[];
}

function renderInline(text: string): ReactNode[] {
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-baseline gap-0.5 border-b border-[#fc8a7d]/60 font-medium text-[#171717] transition-colors hover:border-[#fc8a7d] hover:text-[#d9584a]"
        >
          <span>{linkMatch[1]}</span>
          <ExternalLink
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 translate-y-[0.5px] opacity-60"
          />
        </a>
      );
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded border border-[#171717]/10 bg-[#171717]/[0.05] px-1.5 py-0.5 font-mono text-[12px] text-[#171717]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#171717]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    return part;
  });
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#171717]/15 bg-[#171717] text-[#f0ece6]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#fc8a7d]">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#f0ece6]/65 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <Check aria-hidden="true" className="h-3 w-3 text-[#fc8a7d]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy aria-hidden="true" className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6 text-[#f0ece6]/90">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function NoteMarkdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.trim().startsWith('```')) {
      const language = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <CodeBlock
          key={`code-${blocks.length}`}
          language={language}
          code={codeLines.join('\n')}
        />,
      );
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      blocks.push(
        <hr
          key={`hr-${blocks.length}`}
          className="my-6 border-t border-[#171717]/10"
        />,
      );
      i++;
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push(
        <h4
          key={`h2-${blocks.length}`}
          className="mt-7 text-lg font-semibold tracking-[-0.02em] text-[#171717]"
        >
          {renderInline(line.slice(3).trim())}
        </h4>,
      );
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push(
        <h5
          key={`h3-${blocks.length}`}
          className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#171717]/80"
        >
          {renderInline(line.slice(4).trim())}
        </h5>,
      );
      i++;
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${blocks.length}`}
          className="my-4 flex flex-col gap-2.5 pl-1"
        >
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm leading-6 text-[#171717]/80"
            >
              <span className="mt-0.5 shrink-0 font-mono text-[11px] font-medium text-[#fc8a7d]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="my-4 flex flex-col gap-2">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm leading-6 text-[#171717]/80"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fc8a7d]"
              />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    const paragraphLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].startsWith('## ') &&
      !lines[i].startsWith('### ') &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i]) &&
      !/^[-*]\s+/.test(lines[i])
    ) {
      paragraphLines.push(lines[i].trim());
      i++;
    }

    blocks.push(
      <p
        key={`p-${blocks.length}`}
        className="my-3.5 text-sm leading-7 text-[#171717]/80 sm:text-[15px]"
      >
        {renderInline(paragraphLines.join(' '))}
      </p>,
    );
  }

  return <div>{blocks}</div>;
}

export default function TechnicalNotes({ notes }: TechnicalNotesProps) {
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setOpenNotes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allExpanded = notes.every((note) => Boolean(openNotes[note.id]));

  const toggleAll = () => {
    const nextState = !allExpanded;
    const next: Record<string, boolean> = {};
    for (const note of notes) {
      next[note.id] = nextState;
    }
    setOpenNotes(next);
  };

  return (
    <section
      aria-labelledby="technical-notes-heading"
      className="border-t border-[#171717]/10 py-12"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[#fc8a7d]" />
          <h2 id="technical-notes-heading">Technical Notes</h2>
        </div>

        {notes.length > 1 && (
          <button
            type="button"
            onClick={toggleAll}
            className="cursor-pointer rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#171717]/60 transition-colors hover:bg-[#171717]/6 hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d]"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {notes.map((note, index) => {
          const isOpen = Boolean(openNotes[note.id]);
          const panelId = `tech-note-panel-${note.id}`;
          const triggerId = `tech-note-trigger-${note.id}`;

          return (
            <article
              key={note.id}
              className="overflow-hidden rounded-2xl border border-[#171717]/10 bg-white/60 transition-colors hover:border-[#171717]/20"
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleNote(note.id)}
                className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fc8a7d]"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#171717]/50">
                    <span className="font-medium text-[#fc8a7d]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {note.tag && (
                      <span className="rounded-md border border-[#171717]/10 bg-[#171717]/[0.04] px-2 py-0.5 text-[#171717]/65">
                        {note.tag}
                      </span>
                    )}
                    {note.readingTime && <span>{note.readingTime}</span>}
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.02em] text-[#171717] sm:text-xl">
                    {note.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#171717]/70">
                    {note.summary}
                  </p>
                </div>

                <div className="mt-1 flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#171717]/55">
                  <span className="hidden sm:inline">
                    {isOpen ? 'Close' : 'Read'}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#fc8a7d]' : ''
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="border-t border-[#171717]/10 bg-[#f7f4ef]/70 px-6 pb-7 pt-5 sm:px-8"
                >
                  <NoteMarkdown content={note.content} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
