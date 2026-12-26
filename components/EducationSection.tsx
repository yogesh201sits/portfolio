import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  FadeInView,
  MotionTableRow,
  StaggerGroup,
  StaggerItem,
} from '@/components/HomeMotion';

interface EducationEntry {
  institute: string;
  qualification: string;
  year: string;
  score: string;
}

const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    institute: 'Sinhgad Institute of Technology & Science, Pune',
    qualification: 'B.E. Computer Engineering',
    year: '2027',
    score: '8.73/10',
  },
  {
    institute: 'Karmaveer Bhaurao Patil Mahavidyalaya, Pandharpur',
    qualification: 'HSC (12th), Maharashtra Board',
    year: '2023',
    score: '79.17%',
  },
  {
    institute: 'New English School, Bhalwani, Pandharpur',
    qualification: 'SSC (10th), Maharashtra Board',
    year: '2021',
    score: '93.80%',
  },
];

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-20 text-[#171717] sm:px-10 sm:py-28 lg:px-[6vw]"
    >
      {/* Background lighting & sculpted coral spheres */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft ambient radial glows */}
        <div
          className="absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(252, 138, 125, 0.28) 0%, rgba(255, 210, 202, 0.12) 48%, rgba(252, 138, 125, 0) 72%)',
          }}
        />
        <div
          className="absolute -bottom-24 -left-24 h-[380px] w-[380px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(23, 23, 23, 0.08) 0%, rgba(23, 23, 23, 0) 70%)',
          }}
        />

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="edu-orb-light" cx="30%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#fffaf8" stopOpacity="1" />
              <stop offset="22%" stopColor="#ffd2ca" stopOpacity="0.96" />
              <stop offset="58%" stopColor="#fc9588" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#e4786b" stopOpacity="0.68" />
            </radialGradient>

            <linearGradient id="edu-coral-soft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff7f4" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#fc8a7d" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#d9584a" stopOpacity="0.14" />
            </linearGradient>

            <linearGradient id="edu-ring-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#fc8a7d" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#e06b5e" stopOpacity="0.2" />
            </linearGradient>

            <filter id="edu-shadow-coral" x="-35%" y="-35%" width="170%" height="170%">
              <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#d9584a" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Right-side glowing coral sphere & delicate orbital arc */}
          <circle cx="1310" cy="300" r="78" fill="url(#edu-orb-light)" filter="url(#edu-shadow-coral)" />
          <circle
            cx="1310"
            cy="300"
            r="116"
            stroke="url(#edu-ring-stroke)"
            strokeWidth="1.5"
            strokeDasharray="6 7"
          />

          {/* Subtle triangle accent near top-right */}
          <g filter="url(#edu-shadow-coral)" transform="rotate(-14 1140 165)">
            <polygon
              points="1140,126 1184,198 1096,198"
              fill="url(#edu-coral-soft)"
              stroke="#ffffff"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>

          {/* Left-side lit spheres */}
          <circle cx="96" cy="590" r="56" fill="url(#edu-orb-light)" filter="url(#edu-shadow-coral)" />
          <circle cx="176" cy="648" r="18" fill="url(#edu-orb-light)" filter="url(#edu-shadow-coral)" />
          <circle cx="122" cy="180" r="20" fill="url(#edu-orb-light)" filter="url(#edu-shadow-coral)" />
        </svg>
      </div>

      {/* Top section marker */}
      <FadeInView y={10} duration={0.5} className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          03 / EDUCATION
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          EDU—{String(EDUCATION_ENTRIES.length).padStart(2, '0')}
        </span>
      </FadeInView>

      {/* Section header */}
      <div className="relative z-10 mx-auto mt-12 max-w-6xl sm:mt-16">
        <FadeInView y={20} duration={0.65}>
          <h2
            id="education-heading"
            className="text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#171717]"
          >
            Academic background.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 tracking-[-0.015em] text-[#171717]/65 sm:text-lg">
            Formal education and academic milestones.
          </p>
        </FadeInView>

        {/* Mobile stacked cards */}
        <StaggerGroup stagger={0.09} className="mt-10 flex flex-col gap-4 md:hidden">
          {EDUCATION_ENTRIES.map((entry, idx) => (
            <StaggerItem key={entry.institute} y={18}>
              <Card
                size="sm"
                className="rounded-2xl border border-[#171717]/10 bg-[#f5f2ed]/70 py-4 text-[#171717] ring-0"
              >
                <CardHeader className="gap-2 px-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#171717]/45">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#fc8a7d]"
                      />
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="border-[#171717]/15 bg-[#f0ece6] px-2.5 py-0.5 font-mono text-[11px] font-normal tracking-[0.08em] text-[#171717]/80"
                      >
                        {entry.year}
                      </Badge>
                      <Badge className="bg-[#171717] px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[#f0ece6]">
                        {entry.score}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-[15px] font-medium leading-snug tracking-[-0.015em] text-[#171717]">
                    {entry.institute}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4">
                  <CardDescription className="text-sm text-[#171717]/75">
                    {entry.qualification}
                  </CardDescription>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Desktop & tablet table */}
        <FadeInView
          y={20}
          delay={0.1}
          className="mt-14 hidden overflow-hidden rounded-2xl border border-[#171717]/10 bg-[#f5f2ed]/70 md:block"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-[#171717]/10 hover:bg-transparent">
                <TableHead className="h-12 px-5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#171717]/50 sm:px-6">
                  Institute
                </TableHead>
                <TableHead className="h-12 px-5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#171717]/50 sm:px-6">
                  Qualification
                </TableHead>
                <TableHead className="h-12 px-5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#171717]/50 sm:px-6">
                  Year
                </TableHead>
                <TableHead className="h-12 px-5 text-right font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#171717]/50 sm:px-6">
                  Score
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {EDUCATION_ENTRIES.map((entry, idx) => (
                <MotionTableRow
                  key={entry.institute}
                  delay={0.12 + idx * 0.08}
                  className="border-[#171717]/10 transition-colors hover:bg-[#171717]/[0.03]"
                >
                  <TableCell className="whitespace-normal px-5 py-5 align-middle sm:px-6 sm:py-6">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fc8a7d]"
                      />
                      <div>
                        <div className="font-medium tracking-[-0.015em] text-[#171717] sm:text-[15px]">
                          {entry.institute}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#171717]/40">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-normal px-5 py-5 align-middle text-[#171717]/75 sm:px-6 sm:py-6 sm:text-[15px]">
                    {entry.qualification}
                  </TableCell>
                  <TableCell className="px-5 py-5 align-middle sm:px-6 sm:py-6">
                    <Badge
                      variant="outline"
                      className="border-[#171717]/15 bg-[#f0ece6] px-2.5 py-1 font-mono text-[11px] font-normal tracking-[0.08em] text-[#171717]/80"
                    >
                      {entry.year}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-5 py-5 text-right align-middle sm:px-6 sm:py-6">
                    <Badge className="bg-[#171717] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.06em] text-[#f0ece6]">
                      {entry.score}
                    </Badge>
                  </TableCell>
                </MotionTableRow>
              ))}
            </TableBody>
          </Table>
        </FadeInView>
      </div>

      {/* Bottom markers */}
      <FadeInView
        y={10}
        duration={0.5}
        className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35"
      >
        <span>03 / EDUCATION</span>
        <span>YJ—003</span>
      </FadeInView>
    </section>
  );
}
