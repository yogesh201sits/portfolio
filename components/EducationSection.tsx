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
      {/* Background non-interactive solid circle shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-44 z-0 h-40 w-40 rounded-full bg-[#fc8a7d]/30 sm:right-6 sm:top-52 sm:h-52 sm:w-52 lg:right-[6vw] lg:top-56 lg:h-60 lg:w-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-8 z-0 h-32 w-32 rounded-full bg-[#171717]/[0.07] sm:left-6 sm:bottom-12 sm:h-44 sm:w-44 lg:left-[5vw] lg:h-52 lg:w-52"
      />

      {/* Top section marker */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          03 / EDUCATION
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          EDU—{String(EDUCATION_ENTRIES.length).padStart(2, '0')}
        </span>
      </div>

      {/* Section header */}
      <div className="relative z-10 mx-auto mt-12 max-w-6xl sm:mt-16">
        <h2
          id="education-heading"
          className="text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#171717]"
        >
          Academic background.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 tracking-[-0.015em] text-[#171717]/65 sm:text-lg">
          Formal education and academic milestones.
        </p>

        {/* Mobile stacked cards */}
        <div className="mt-10 flex flex-col gap-4 md:hidden">
          {EDUCATION_ENTRIES.map((entry, idx) => (
            <Card
              key={entry.institute}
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
          ))}
        </div>

        {/* Desktop & tablet table */}
        <div className="mt-14 hidden overflow-hidden rounded-2xl border border-[#171717]/10 bg-[#f5f2ed]/70 md:block">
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
                <TableRow
                  key={entry.institute}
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Bottom markers */}
      <div className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
        <span>03 / EDUCATION</span>
        <span>YJ—003</span>
      </div>
    </section>
  );
}
