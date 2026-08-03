import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, HandHeart, Handshake, BookOpen, Mail, Phone, MapPin } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Reveal } from "@/components/site/Reveal";
import { DonateSection } from "@/components/site/DonateSection";
import {
  InvolvementFormDialog,
  type InvolvementKind,
} from "@/components/site/InvolvementFormDialog";
// Use static public assets for hero and logo to avoid asset loader issues in dev
const heroUrl = "/hero-image.png";
const logoUrl = "/foundation-logo.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Framezomania Foundation — Stories that create change" },
      {
        name: "description",
        content:
          "Framezomania Foundation works across education, culture, health and community, telling human stories that create lasting social change.",
      },
      { property: "og:title", content: "Framezomania Foundation" },
      {
        property: "og:description",
        content:
          "Education, culture, health and community — human stories that create lasting social change.",
      },
    ],
  }),
  component: Home,
});

/* PLACEHOLDER CONTENT — replace each item marked [PLACEHOLDER] with final copy. */

const focusAreas = [
  {
    title: "Education & Skills",
    body: "Workshops, short-term training, AI literacy, digital skills, media education, and career-oriented learning for every stage of life.",
  },
  {
    title: "Culture & Heritage",
    body: "Documenting untold stories, traditional artisans, and grassroots changemakers through the India Story Project and community storytelling.",
  },
  {
    title: "Health & Awareness",
    body: "Public awareness campaigns and outreach programs that bring health information and social issues into everyday conversation.",
  },
  {
    title: "Community & Empowerment",
    body: "Building bridges between media innovation and grassroots action, creating opportunities for inclusive, sustainable growth.",
  },
];

const involvement = [
  {
    icon: HandHeart,
    title: "Volunteer",
    kind: "volunteer" as InvolvementKind,
    body: "[PLACEHOLDER] Short description of what volunteers do with the foundation.",
    cta: "Become a volunteer",
  },
  {
    icon: Handshake,
    title: "Partner With Us",
    kind: "partner" as InvolvementKind,
    body: "[PLACEHOLDER] Short description of partnership opportunities.",
    cta: "Start a conversation",
  },
  {
    icon: BookOpen,
    title: "Share a Story",
    kind: "story" as InvolvementKind,
    body: "[PLACEHOLDER] Short description of how people can share their story.",
    cta: "Share your story",
  },
];

const CONTACT_EMAIL = "framezomania@gmail.com";

function Home() {
  const [formKind, setFormKind] = useState<InvolvementKind | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      {/* 1. Opening image */}
      <section
        id="home"
        className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden pt-24"
        style={{ backgroundColor: "#fdf6e9" }}
      >
        <img
          src={heroUrl}
          alt="Illustration of children and community members learning, creating art, dancing and caring for each other aboard a paper boat"
          width={1536}
          height={1024}
          fetchPriority="high"
          className="w-full max-w-6xl object-contain px-4"
        />
        <a
          href="#about"
          aria-label="Scroll to About Us"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full p-3 text-foreground/60 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronDown className="h-6 w-6 animate-bounce motion-reduce:animate-none" />
        </a>
      </section>

      {/* 2. About */}
      <section id="about" className="mx-auto max-w-5xl px-5 py-24 sm:py-32">
        <div className="space-y-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-accent">About Us</p>
            <h2 className="mt-5 max-w-4xl text-4xl leading-[1.1] sm:text-5xl">
              Stories that empower, skills that transform
            </h2>
          </Reveal>

          <Reveal>
            <p className="max-w-4xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Framezomania Foundation is the social impact initiative of Framezomania Production
              Private Limited. We combine documentary filmmaking, digital storytelling, and
              hands-on training to create lasting change across education, culture, healthcare,
              and community development.
            </p>
          </Reveal>

          <Reveal>
            <div className="grid gap-10 border-t border-border pt-10 sm:grid-cols-2">
              <div>
                <h3 className="text-xl">Our Mission</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  To equip students, youth, women, entrepreneurs, and working professionals
                  with practical, future-ready skills in AI, digital media, and career-oriented
                  learning so they can advance their lives and livelihoods.
                </p>
              </div>
              <div>
                <h3 className="text-xl">Our Vision</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  A more informed, skilled, and inclusive society where creativity, technology,
                  and storytelling inspire individuals and strengthen communities.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area, i) => (
            <Reveal key={area.title} delay={i * 80} className="bg-background">
              <div className="h-full bg-card p-7">
                <h3 className="text-xl">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Get Involved */}
      <section id="get-involved" className="bg-secondary/60 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-accent">Get Involved</p>
            <h2 className="mt-5 max-w-2xl text-4xl leading-[1.1] sm:text-5xl">
              There is a place here for everyone
            </h2>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-muted-foreground">
              [PLACEHOLDER] One line inviting people to take part. Tell me which involvement
              options you want and I will adjust these cards.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {involvement.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <article className="group flex h-full flex-col rounded-sm border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50">
                  <item.icon className="h-6 w-6 text-accent" aria-hidden="true" />
                  <h3 className="mt-6 text-2xl">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormKind(item.kind)}
                    className="mt-7 inline-flex w-fit items-center gap-2 border-b border-accent/50 pb-1 text-sm text-accent transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.cta}
                    <span aria-hidden="true">→</span>
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
          <InvolvementFormDialog
            kind={formKind}
            onOpenChange={(open) => !open && setFormKind(null)}
          />

        </div>
      </section>

      {/* 4. Donate */}
      <DonateSection />

      {/* 5. Footer */}
      <footer className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-3">
          <div>
            <img
              src={logoUrl}
              alt="Framezomania Foundation logo"
              width={1920}
              height={839}
              loading="lazy"
              className="h-11 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A social impact initiative using storytelling, technology, and education to build
              an informed, skilled, and inclusive society.
            </p>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.2em] text-foreground">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-accent">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>[PLACEHOLDER] phone number</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>[PLACEHOLDER] office address</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.2em] text-foreground">Follow</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>[PLACEHOLDER] Instagram</li>
              <li>[PLACEHOLDER] Facebook</li>
              <li>[PLACEHOLDER] YouTube / LinkedIn</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/70">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Framezomania Foundation. All rights reserved.</p>
            <div className="flex gap-6">
              <span>Privacy Policy [PLACEHOLDER link]</span>
              <span>Terms &amp; Conditions [PLACEHOLDER link]</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
