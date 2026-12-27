import {
  Ban,
  Code2,
  Radio,
  Search,
  Terminal,
  Waves,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
}

const TECH_LOGOS: Record<string, string> = {
  'Apache Kafka': '/tech/apachekafka.svg',
  Bun: '/tech/bun.svg',
  Clerk: '/tech/clerk.svg',
  'Cloudflare Clef': '/tech/cloudflare.svg',
  Composio: '/tech/composio.ico',
  Convex: '/tech/convex.svg',
  Docker: '/tech/docker.svg',
  E2B: '/tech/e2b.ico',
  Edgestore: '/tech/edgestore.ico',
  Firecrawl: '/tech/firecrawl.svg',
  Groq: '/tech/groq.svg',
  Hono: '/tech/hono.svg',
  'Hugging Face': '/tech/huggingface.svg',
  'JSON Schema': '/tech/jsonschema.svg',
  KafkaJS: '/tech/kafkajs.svg',
  LangChain: '/tech/langchain.svg',
  MCP: '/tech/mcp.svg',
  Neo4j: '/tech/neo4j.svg',
  'Next.js': '/tech/nextjs.svg',
  'Node.js': '/tech/nodejs.svg',
  OpenTelemetry: '/tech/opentelemetry.svg',
  Playwright: '/tech/playwright.svg',
  PostgreSQL: '/tech/postgresql.svg',
  Prisma: '/tech/prisma.svg',
  Python: '/tech/python.svg',
  Qdrant: '/tech/qdrant.svg',
  React: '/tech/react.svg',
  'Tailwind CSS': '/tech/tailwindcss.svg',
  TypeScript: '/tech/typescript.svg',
  Zod: '/tech/zod.svg',
  Zustand: '/tech/zustand.svg',
};

const FALLBACK_ICONS: Record<string, LucideIcon> = {
  AbortSignal: Ban,
  'Event Emitter': Zap,
  OpenTUI: Terminal,
  SSE: Radio,
  Seltz: Search,
  'Web Streams API': Waves,
};

export default function TechLogo({
  name,
  size = 16,
  className = '',
}: TechLogoProps) {
  const src = TECH_LOGOS[name];

  if (src) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        draggable={false}
        className={`shrink-0 object-contain ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const Icon = FALLBACK_ICONS[name] ?? Code2;

  return (
    <Icon
      aria-hidden="true"
      width={size}
      height={size}
      className={`shrink-0 text-[#171717]/70 ${className}`}
    />
  );
}
