import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  MessageCircle,
  Phone,
  Ruler,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import {
  CountUpLabel,
  HeroTitle,
  HeroVideo,
  KineticBand,
  MediaReveal,
  MotionLayer,
  ParallaxMedia,
  Reveal,
} from "@/components/motion-effects";
import { process, reasons, solutions } from "@/lib/site-content";

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <MotionLayer />
      <SiteHeader />

      <main id="main-content">
        <section id="top" className="hero-section" aria-labelledby="hero-title">
          <Image
            src="/4.jpeg"
            alt=""
            fill
            loading="eager"
            sizes="100vw"
            className="hero-still object-cover"
            aria-hidden="true"
          />
          <HeroVideo />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="site-shell relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-between py-8 text-white lg:min-h-[calc(100svh-6rem)] lg:py-12">
            <div className="flex items-center justify-between gap-6">
              <p className="eyebrow text-white/80">Structural fabrication · Venue infrastructure</p>
              <p className="hidden max-w-[17rem] text-right text-xs leading-5 text-white/70 md:block">
                Banquet halls · German hangers · Mezzanines · Custom event structures
              </p>
            </div>

            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-9 xl:col-span-8">
                <HeroTitle />
                <div className="hero-intro">
                  <p className="mt-6 max-w-2xl text-base leading-7 text-white/82 sm:text-lg sm:leading-8">
                    Swastik Fabrications designs, fabricates, and installs the engineered structures behind banquet halls,
                    wedding venues, and ambitious event spaces.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link className="button-light magnetic" href="#contact">
                      Discuss your project
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                    <Link className="button-ghost-light magnetic" href="#projects">
                      Explore our work
                      <ArrowDown aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="hidden border-l border-white/30 pl-6 lg:col-span-3 lg:block xl:col-span-4 xl:justify-self-end">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Built beneath the finish</p>
                <p className="mt-3 max-w-xs font-display text-2xl leading-tight">
                  Engineering strength that makes premium venue design possible.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-paper">
          <div className="site-shell grid divide-y divide-line py-2 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              ["Built for", "Banquet & event venues"],
              ["Capability", "Design to installation"],
              ["Project fit", "New builds & expansion"],
            ].map(([label, value]) => (
              <div key={label} className="py-6 md:px-8 md:first:pl-0 md:last:pr-0">
                <p className="eyebrow text-muted-foreground">{label}</p>
                <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-ink">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <KineticBand />

        <section id="solutions" className="section-pad bg-canvas scroll-mt-24">
          <div className="site-shell">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-4">
                <SectionLabel index="01">Structural solutions</SectionLabel>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <h2 className="section-title text-balance">Infrastructure shaped around the venue you want to build.</h2>
                <p className="section-intro">
                  Not off-the-shelf sheds. Each solution responds to site conditions, capacity, spatial planning, and the
                  final guest experience.
                </p>
              </div>
            </div>

            <div className="mt-16 divide-y divide-line border-y border-line">
              {solutions.map((solution) => (
                <Reveal key={solution.title} distance={72}>
                <article className="solution-row group">
                  <MediaReveal className="solution-image">
                    <Image src={solution.image} alt={solution.alt} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
                  </MediaReveal>
                  <div className="grid content-between gap-10 py-8 lg:py-10">
                    <div>
                      <span className="eyebrow text-brass">{solution.index}</span>
                      <h3 className="mt-3 font-display text-4xl font-medium leading-none tracking-[-0.035em] text-ink sm:text-5xl">
                        {solution.title}
                      </h3>
                      <p className="mt-5 max-w-xl text-base leading-7 text-steel">{solution.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                      {solution.benefits.map((benefit) => (
                        <span key={benefit} className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                          <Check className="size-4 text-brass" aria-hidden="true" />
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link href="#contact" className="solution-link" aria-label={`Discuss a ${solution.title} project`}>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="section-pad overflow-hidden bg-ink text-paper scroll-mt-24">
          <div className="site-shell">
            <div className="grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionLabel index="02">Engineering meets celebration</SectionLabel>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <h2 className="section-title text-balance text-paper">
                  The spectacle guests remember begins with a structure they never have to think about.
                </h2>
              </div>
            </div>

            <div className="mt-16 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
              <figure className="relative min-h-[30rem] overflow-hidden lg:col-span-7 lg:row-span-2">
                <ParallaxMedia className="absolute inset-0">
                  <Image src="/3.jpeg" alt="Spacious banquet hall interior with dining furniture and sculptural illuminated ceiling decor" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
                </ParallaxMedia>
                <figcaption className="image-caption">Completed venue · spatial scale</figcaption>
              </figure>
              <figure className="relative min-h-64 overflow-hidden lg:col-span-5">
                <ParallaxMedia className="absolute inset-0">
                  <Image src="/2.jpeg" alt="Illuminated geometric ceiling installation with intricate cutwork panels" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-top" />
                </ParallaxMedia>
                <figcaption className="image-caption">Fabricated detail · ceiling geometry</figcaption>
              </figure>
              <div className="flex min-h-64 flex-col justify-between border border-white/15 p-7 lg:col-span-5 lg:p-9">
                <Ruler className="size-7 text-brass-light" aria-hidden="true" />
                <div>
                  <p className="eyebrow text-white/50">The transformation</p>
                  <p className="mt-3 max-w-md font-display text-3xl leading-tight text-paper">
                    Engineering → fabrication → installation → a venue ready for its final experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad bg-paper scroll-mt-24">
          <div className="site-shell">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-4">
                <SectionLabel index="03">Selected work</SectionLabel>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <h2 className="section-title text-balance">One venue, seen through scale, atmosphere, and detail.</h2>
                <p className="section-intro">
                  Verified project names, dimensions, locations, and engineering case studies will be added as the project archive is documented.
                </p>
              </div>
            </div>

            <div className="mt-16 grid gap-5 lg:grid-cols-12">
              <figure className="project-figure min-h-[30rem] lg:col-span-8 lg:min-h-[42rem]">
                <ParallaxMedia className="absolute inset-0">
                  <Image src="/5.jpeg" alt="Completed banquet hall arranged for an event beneath large illuminated ceiling installations" fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
                </ParallaxMedia>
                <figcaption className="project-meta">
                  <span>Completed venue</span>
                  <span>[PROJECT NAME] · [LOCATION]</span>
                </figcaption>
              </figure>
              <div className="grid gap-5 lg:col-span-4">
                <figure className="project-figure min-h-[21rem]">
                  <ParallaxMedia className="absolute inset-0">
                    <Image src="/1.jpeg" alt="Ornate arched venue entrance lined with chandeliers and floral arrangements" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                  </ParallaxMedia>
                  <figcaption className="project-meta"><span>Arrival experience</span><span>Interior detail</span></figcaption>
                </figure>
                <figure className="project-figure min-h-[21rem]">
                  <ParallaxMedia className="absolute inset-0">
                    <Image src="/2.jpeg" alt="Close view of an illuminated geometric ceiling installation with intricate patterned panels" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover object-top" />
                  </ParallaxMedia>
                  <figcaption className="project-meta"><span>Ceiling installation</span><span>Fabricated detail</span></figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad border-y border-line bg-canvas">
          <div className="site-shell grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel index="04">Why Swastik</SectionLabel>
              <h2 className="mt-8 max-w-sm font-display text-5xl font-medium leading-[0.95] tracking-[-0.04em] text-ink">
                Serious structures. Beautiful outcomes.
              </h2>
            </div>
            <div className="divide-y divide-line border-t border-line lg:col-span-7 lg:col-start-6">
              {reasons.map((reason, index) => (
                <div key={reason} className="flex min-h-20 items-center gap-5 py-5">
                  <CountUpLabel delay={index * 0.05}>
                    <span className="font-display text-2xl text-brass">{String(index + 1).padStart(2, "0")}</span>
                  </CountUpLabel>
                  <Reveal delay={index * 0.05} distance={18}>
                    <p className="text-base font-semibold tracking-[-0.02em] text-ink sm:text-lg">{reason}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section-pad bg-paper scroll-mt-24">
          <div className="site-shell">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionLabel index="05">How projects move</SectionLabel>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <h2 className="section-title text-balance">A clear path from an open site or existing venue to a buildable solution.</h2>
              </div>
            </div>

            <ol className="mt-16 grid border-y border-line md:grid-cols-2 lg:grid-cols-5">
              {process.map((step) => (
                <li key={step.index} className="process-step">
                  <span className="font-display text-4xl text-brass">{step.index}</span>
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-ink">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-steel">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden bg-ink text-paper scroll-mt-24">
          <Image src="/3.jpeg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,25,22,.98)_0%,rgba(23,25,22,.9)_52%,rgba(23,25,22,.55)_100%)]" aria-hidden="true" />
          <div className="site-shell relative z-10 grid gap-14 py-24 lg:grid-cols-12 lg:py-36">
            <div className="lg:col-span-8">
              <p className="eyebrow text-brass-light">Planning your next venue?</p>
              <h2 className="mt-5 max-w-4xl font-display text-[clamp(3.4rem,7vw,7.5rem)] font-medium leading-[0.86] tracking-[-0.05em] text-balance">
                Let’s make the ambition buildable.
              </h2>
              <p className="mt-7 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                Share the site, approximate dimensions, intended use, and timeline. We’ll begin with the structural conversation.
              </p>
            </div>
            <div className="flex flex-col justify-end gap-3 lg:col-span-4">
              <Link className="button-light justify-between" href="mailto:?subject=Project enquiry for Swastik Fabrications">
                Email project brief
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link className="contact-placeholder" href="#contact" aria-disabled="true">
                <Phone aria-hidden="true" />
                <span><small>Call</small>[PHONE NUMBER]</span>
              </Link>
              <Link className="contact-placeholder" href="#contact" aria-disabled="true">
                <MessageCircle aria-hidden="true" />
                <span><small>WhatsApp</small>[WHATSAPP NUMBER]</span>
              </Link>
              <p className="mt-2 text-xs leading-5 text-white/45">Contact details are intentionally marked for verified business information before launch.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-white/65">
        <div className="site-shell grid gap-10 border-t border-white/10 py-10 md:grid-cols-2 md:items-end">
          <div>
            <p className="font-display text-3xl text-paper">Swastik Fabrications</p>
            <p className="mt-2 max-w-md text-sm leading-6">Engineered structures for banquet halls, wedding venues, and large-scale events.</p>
          </div>
          <div className="flex flex-col gap-5 md:items-end">
            <Link href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-paper hover:text-brass-light">
              Back to top <ArrowRight className="size-4 -rotate-90" aria-hidden="true" />
            </Link>
            <p className="text-xs">© Swastik Fabrications. Business details pending verification.</p>
          </div>
        </div>
      </footer>

      <div className="mobile-contact-bar md:hidden" aria-label="Project contact actions">
        <Link href="#contact"><MessageCircle aria-hidden="true" /> Project inquiry</Link>
        <Link href="#contact"><ChevronRight aria-hidden="true" /></Link>
      </div>
    </>
  );
}
