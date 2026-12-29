import {
  Ban,
  Bot,
  Code2,
  Database,
  Layers,
  Monitor,
  Radio,
  Route,
  Search,
  Terminal,
  Waves,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface TechLogoProps {
  name: string;
  size?: number | string;
  className?: string;
}

const TECH_LOGOS: Record<string, string> = {
  'Apache Kafka': '/tech/apachekafka.svg',
  Bun: '/tech/bun.svg',
  Clerk: '/tech/clerk.svg',
  ChromaDB: '/tech/chromadb.ico',
  'Cloudflare Clef': '/tech/cloudflare.svg',
  Composio: '/tech/composio.ico',
  Convex: '/tech/convex.svg',
  Docker: '/tech/docker.svg',
  E2B: '/tech/e2b.ico',
  Edgestore: '/tech/edgestore.ico',
  Express: '/tech/express.svg',
  Firecrawl: '/tech/firecrawl.svg',
  Git: '/tech/git.svg',
  GitHub: '/tech/github.svg',
  Groq: '/tech/groq.svg',
  Hono: '/tech/hono.svg',
  'Hugging Face': '/tech/huggingface.svg',
  'JSON Schema': '/tech/jsonschema.svg',
  Java: '/tech/java.svg',
  KafkaJS: '/tech/kafkajs.svg',
  LangChain: '/tech/langchain.svg',
  LangGraph: '/tech/langgraph.svg',
  MCP: '/tech/mcp.svg',
  MongoDB: '/tech/mongodb.svg',
  MySQL: '/tech/mysql.svg',
  Neo4j: '/tech/neo4j.svg',
  'Next.js': '/tech/nextjs.svg',
  'Node.js': '/tech/nodejs.svg',
  OpenTelemetry: '/tech/opentelemetry.svg',
  Playwright: '/tech/playwright.svg',
  PostgreSQL: '/tech/postgresql.svg',
  Prisma: '/tech/prisma.svg',
  Prometheus: '/tech/prometheus.svg',
  Python: '/tech/python.svg',
  Qdrant: '/tech/qdrant.svg',
  React: '/tech/react.svg',
  Redis: '/tech/redis.svg',
  'Tailwind CSS': '/tech/tailwindcss.svg',
  TypeScript: '/tech/typescript.svg',
  Zod: '/tech/zod.svg',
  Zustand: '/tech/zustand.svg',
};

const FALLBACK_ICONS: Record<string, LucideIcon> = {
  AbortSignal: Ban,
  'Agentic AI': Bot,
  Daytona: Monitor,
  'Drizzle ORM': Database,
  'Event Emitter': Zap,
  OpenRouter: Route,
  OpenTUI: Terminal,
  RAG: Layers,
  SQL: Database,
  SSE: Radio,
  Seltz: Search,
  'Trigger.dev': Zap,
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
      className={`shrink-0 text-[#171717]/70 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
