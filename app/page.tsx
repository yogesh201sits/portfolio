import { IBM_Plex_Mono } from "next/font/google";
import ContactSection from "../components/ContactSection";
import EducationSection from "../components/EducationSection";
import {
  HeroMaskedLine,
  MotionProvider,
  MountFade,
  ScrollProgressBar,
} from "../components/HomeMotion";
import PatternWaves from "../components/PatternWaves";
import PortfolioNav from "../components/PortfolioNav";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";
import SocialLinks from "../components/SocialLinks";

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

export default function Home() {
  return (
    <MotionProvider>
      <main
        className={`${plexMono.variable} bg-[#f0ece6] text-[#171717]`}
      >
        <ScrollProgressBar />
        <PortfolioNav />
        <section id="intro" className="relative min-h-svh overflow-hidden">
          {/* Right visual */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-35 sm:w-[52vw] sm:opacity-100">
            <PatternWaves
              preset="silk"
              color="#fc8a7d"
              backgroundColor="#f0ece6"
              fade="edges"
              interactive
              cursorSize={50}
              cursorStrength={0.6}
              pattern="dot"
              wave="silk"
              spacing={9}
              markSize={0.95}
              depth={0.95}
              light={0}
              shine={0.8}
              contrast={1.2}
              speed={0.35}
              scale={1}
              direction={20}
              opacity={1}
              fadeSize={0.5}
              characters=".:-=+*#%@"
              intro
              paused={false}
            />
          </div>

          {/* Hero content */}
          <div className="relative z-10 flex min-h-svh items-center px-6 py-16 sm:px-10 sm:py-12 lg:px-[6vw]">
            <div className="w-full">
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-10">
                <h1 className="max-w-full text-left text-[clamp(2.85rem,13vw,8rem)] font-semibold leading-[0.82] tracking-[-0.06em] sm:max-w-[70vw] sm:text-[clamp(4rem,8.5vw,8rem)] sm:leading-[0.78] sm:tracking-[-0.085em] md:max-w-[54vw] lg:max-w-[58vw]">
                  <HeroMaskedLine delay={0.08} className="pb-[0.06em]">
                    YOGESH
                  </HeroMaskedLine>
                  <HeroMaskedLine delay={0.18} className="pb-[0.06em] text-[#fc8a7d]">
                    JAMDADE
                  </HeroMaskedLine>
                </h1>

                <SocialLinks />
              </div>

              <MountFade
                delay={0.32}
                y={16}
                className="mt-12 flex max-w-2xl flex-col gap-5 sm:ml-[4vw] lg:ml-[8vw]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
                  Software Engineer
                </span>

                <p className="max-w-md text-lg leading-7 tracking-[-0.02em] text-[#171717]/70 sm:text-xl">
                  I build systems around AI, infrastructure, and developer tools.
                </p>
              </MountFade>
            </div>
          </div>

          {/* Footer markers */}
          <MountFade
            delay={0.5}
            y={8}
            className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35 sm:left-10"
          >
            01 / INTRO
          </MountFade>

          <MountFade
            delay={0.55}
            y={8}
            className="absolute bottom-6 right-6 font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35 sm:right-10"
          >
            YJ—001
          </MountFade>
        </section>

        <SkillsSection />
        <EducationSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </MotionProvider>
  );
}