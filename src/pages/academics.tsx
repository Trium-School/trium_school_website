import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router";
import { Helmet } from "@dr.pogodin/react-helmet";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Users,
  Lightbulb,
  BarChart2,
} from "lucide-react";
import { academics } from "virtual:content";
// const site = "https://triumschool.in";
// const url = `${site}/academics`;
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-60px",
      }}
      transition={{
        duration: 0.6,
        delay,
        ease: "easeOut" as const,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
const pillarIcons = [BookOpen, Users, Lightbulb, BarChart2];

const programmeColors = [
  {
    bg: "bg-[#51aafd]", // Blue - Early Years
    text: "text-white",
    badge: "bg-white text-[#51aafd]",
  },
  {
    bg: "bg-[#69bb44]", // Green - Primary School
    text: "text-white",
    badge: "bg-white text-[#69bb44]",
  },
  {
    bg: "bg-[#fe584a]", // Red - Secondary School
    text: "text-white",
    badge: "bg-white text-[#fe584a]",
  },
];

export default function AcademicsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const params = new globalThis.URLSearchParams(location.search);
    const programmeId = params.get("programme");

    if (!programmeId) return;

    const index = academics.programmes.findIndex(
      (prog) => String(prog.id) === programmeId,
    );

    if (index !== -1) {
      setActiveTab(index);
    }
  }, [location.search]);
  // useEffect(() => {
  //   if (location.hash !== "#programmes") return;

  //   const element = document.getElementById("programmes");

  //   if (!element) return;

  //   const frame = requestAnimationFrame(() => {
  //     element.scrollIntoView({
  //       behavior: "smooth",
  //       block: "start",
  //     });
  //   });

  //   return () => cancelAnimationFrame(frame);
  // }, [location.pathname, location.hash, location.search]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://triumschool.in/academics#webpage",
        url: "https://triumschool.in/academics",
        name: "Primary School in Makhmalabad, Nashik | The Trium School",
        description:
          "The Trium School offers Nursery to Grade 5 in Makhmalabad Nashik, with inquiry-based teaching, hands-on projects, STEM, sports and creative arts.",
        isPartOf: {
          "@id": "https://triumschool.in/#website",
        },
        about: {
          "@id": "https://triumschool.in/#school",
        },
        mainEntity: {
          "@id": "https://triumschool.in/academics#programmes",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://triumschool.in/media/Students%20Walking%20Through%20Modern%20Campus.png",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "ItemList",
        "@id": "https://triumschool.in/academics#programmes",
        name: "Academic Programmes at The Trium School",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Early Years",
            description:
              "Nursery to KG, ages 3–6. A play-based programme developing foundational literacy, numeracy and social skills.",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Primary School",
            description:
              "Grades 1–5, ages 6–11. A progressive CBSE curriculum aligned with NEP, developing academic foundations, critical thinking and collaboration.",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Secondary School",
            description:
              "Grades 6–10, ages 11–16. A progressive CBSE curriculum connecting disciplines and developing critical thinking and problem-solving.",
          },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Primary School in Makhmalabad, Nashik | The Trium School</title>
        <meta
          name="description"
          content="The Trium School offers Nursery to Grade 5 in Makhmalabad Nashik, with inquiry-based teaching, hands-on projects, STEM, sports and creative arts."
        />
        <link rel="canonical" href="https://triumschool.in/academics" />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="The Trium School" />
        <meta property="og:url" content="https://triumschool.in/academics" />
        <meta
          property="og:title"
          content="Primary School in Makhmalabad, Nashik | The Trium School"
        />
        <meta
          property="og:description"
          content="The Trium School offers Nursery to Grade 5 in Makhmalabad Nashik, with inquiry-based teaching, hands-on projects, STEM, sports and creative arts."
        />
        <meta
          property="og:image"
          content="https://triumschool.in/media/Students%20Walking%20Through%20Modern%20Campus.png"
        />
        <meta
          property="og:image:alt"
          content="Students walking through the modern campus at The Trium School"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Primary School in Makhmalabad, Nashik | The Trium School"
        />
        <meta
          name="twitter:description"
          content="The Trium School offers Nursery to Grade 5 in Makhmalabad Nashik, with inquiry-based teaching, hands-on projects, STEM, sports and creative arts."
        />
        <meta
          name="twitter:image"
          content="https://triumschool.in/media/Students%20Walking%20Through%20Modern%20Campus.png"
        />
        <meta
          name="twitter:image:alt"
          content="Students walking through the modern campus at The Trium School"
        />

        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, "\\u003c")}
        </script>
      </Helmet>

      <main>
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="relative h-[420px] md:h-[520px] overflow-hidden">
          <img
            src="media/Students Walking Through Modern Campus.png"
            alt="Students engaged in classroom learning at The Trium School"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1440}
            height={520}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/40 pointer-events-none" />
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <FadeUp>
              <p className="text-sm font-semibold text-accent mb-3 tracking-wide uppercase">
                {academics.hero.eyebrow}
              </p>
              <h1
                className="text-3xl md:text-5xl font-bold text-white max-w-4xl leading-tight"
                style={{
                  fontFamily: "var(--font-heading)",
                }}
              >
                {academics.hero.title}
              </h1>
              <p className="mt-4 text-white/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                {academics.hero.subtitle}
              </p>
            </FadeUp>
          </div>
        </section>

        {/* ── Teaching Philosophy ──────────────────────────────────────── */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4">
            <FadeUp className="text-center mb-14">
              <h2
                className="text-3xl md:text-4xl font-bold text-primary mb-4"
                style={{
                  fontFamily: "var(--font-heading)",
                }}
              >
                {academics.philosophy.heading}
              </h2>
              {academics.philosophy.body.map((para) => (
                <p
                  key={para.id}
                  className="text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-3"
                >
                  {para.text}
                </p>
              ))}
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {academics.philosophy.pillars.map((pillar, i) => {
                const Icon = pillarIcons[i];

                const cardColors = [
                  "#51aafd", // Blue
                  "#69bb44", // Green
                  "#fe584a", // Red
                  "#fec132", // Yellow
                ];

                return (
                  <FadeUp key={pillar.id} delay={i * 0.08}>
                    <div
                      className="rounded-2xl p-6 border border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full"
                      style={{
                        backgroundColor: cardColors[i % cardColors.length],
                      }}
                    >
                      <div className="w-11 h-11 rounded-xl bg-white/25 flex items-center justify-center mb-4">
                        <Icon size={20} className="text-white" />
                      </div>

                      <h3
                        className="font-bold text-white mb-2"
                        style={{
                          fontFamily: "var(--font-heading)",
                        }}
                      >
                        {pillar.title}
                      </h3>

                      <p className="text-white text-sm leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Pre-Primary Curriculum ───────────────────────────────────── */}
        <section className="py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <FadeUp>
              <h2
                className="text-3xl md:text-4xl font-bold text-primary mb-6"
                style={{
                  fontFamily: "var(--font-heading)",
                }}
              >
                {academics.pre_primary.heading}
              </h2>
              {academics.pre_primary.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-muted-foreground leading-relaxed mb-4"
                >
                  {paragraph}
                </p>
              ))}
              <button
                onClick={() => navigate("/our-partners")}
                className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-3.5 rounded-full hover:bg-accent/90 transition-colors mt-4"
              >
                {academics.pre_primary.button}
                <ArrowRight size={18} />
              </button>
            </FadeUp>
          </div>
        </section>

        {/* ── Programmes ───────────────────────────────────────────────── */}
        <section id="programmes" className="py-20 bg-muted/30 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-4">
            <FadeUp className="text-center mb-10">
              <h2
                className="text-3xl md:text-4xl font-bold text-primary"
                style={{
                  fontFamily: "var(--font-heading)",
                }}
              >
                Our programmes
              </h2>
            </FadeUp>

            {/* Tab buttons */}
            <div className="flex justify-center gap-3 mb-10 flex-wrap">
              {academics.programmes.map((prog, i) => (
                <button
                  key={prog.id}
                  onClick={() => setActiveTab(i)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === i ? "bg-primary text-white shadow-md" : "bg-background border border-border text-foreground hover:border-primary/40"}`}
                >
                  {prog.name}
                </button>
              ))}
            </div>

            {/* Active programme card */}
            {academics.programmes.map((prog, i) => (
              <div
                key={prog.id}
                className={activeTab === i ? "block" : "hidden"}
              >
                <FadeUp>
                  <div className="bg-background rounded-3xl overflow-hidden border border-border shadow-sm">
                    <div
                      className={`${programmeColors[i % programmeColors.length].bg} px-8 py-6 flex flex-wrap items-center justify-between gap-4`}
                    >
                      <div>
                        <h3
                          className={`text-2xl font-bold ${programmeColors[i % programmeColors.length].text}`}
                          style={{
                            fontFamily: "var(--font-heading)",
                          }}
                        >
                          {prog.name}
                        </h3>
                        <p
                          className={`${programmeColors[i % programmeColors.length].text} opacity-80 text-sm mt-1`}
                        >
                          {prog.grades} · {prog.age_range}
                        </p>
                      </div>
                      <span
                        className={`${programmeColors[i].badge} text-xs font-bold px-4 py-1.5 rounded-full`}
                      >
                        {prog.boards}
                      </span>
                    </div>
                    <div className="p-8">
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {prog.description}
                      </p>
                      <h4 className="font-bold text-foreground mb-4">
                        What students learn:
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {prog.highlights.map((h, i) => {
                          const bulletColors = [
                            "#51aafd", // Blue
                            "#69bb44", // Green
                            "#fe584a", // Red
                            "#fec132", // Yellow
                          ];

                          return (
                            <li key={h.id} className="flex items-start gap-2.5">
                              <CheckCircle2
                                size={17}
                                className="mt-0.5 shrink-0"
                                style={{
                                  color: bulletColors[i % bulletColors.length],
                                }}
                              />
                              <span className="text-sm text-foreground">
                                {h.text}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </FadeUp>
              </div>
            ))}
          </div>
        </section>

        {/* ── Co-curricular ────────────────────────────────────────────── */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4">
            <FadeUp className="text-center mb-4">
              <h2
                className="text-3xl md:text-4xl font-bold text-primary"
                style={{
                  fontFamily: "var(--font-heading)",
                }}
              >
                {academics.cocurricular.heading}
              </h2>
            </FadeUp>
            <FadeUp delay={0.1} className="text-center mb-14">
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {academics.cocurricular.subheading}
              </p>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {academics.cocurricular.areas.map((area, i) => {
                const cardColors = [
                  "#51aafd", // Blue
                  "#69bb44", // Green
                  "#fe584a", // Red
                  "#fec132", // Yellow
                ];

                return (
                  <FadeUp key={area.id} delay={i * 0.07}>
                    <div
                      className="group rounded-2xl p-6 border border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full"
                      style={{
                        backgroundColor: cardColors[i % cardColors.length],
                      }}
                    >
                      <div className="w-2 h-8 bg-white rounded-full mb-4 group-hover:h-10 transition-all duration-300" />

                      <h3
                        className="font-bold text-white mb-2"
                        style={{
                          fontFamily: "var(--font-heading)",
                        }}
                      >
                        {area.title}
                      </h3>

                      <p className="text-white text-sm leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                  </FadeUp>
                );
              })}
            </div>

            {/* Sports image accent */}
            <FadeUp delay={0.2} className="mt-12">
              <div className="rounded-3xl overflow-hidden h-56 md:h-72 relative">
                <img
                  src="media/Sports.png"
                  alt="Students playing sports at The Trium School"
                  className="w-full h-full object-cover object-bottom opacity-98"
                  loading="lazy"
                  width={1200}
                  height={400}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent pointer-events-none" />
                <div className="absolute inset-0 flex items-center px-8 md:px-14 pointer-events-none">
                  <p
                    className="text-white text-2xl md:text-3xl font-bold max-w-sm leading-snug"
                    style={{
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    Sport builds character as much as it builds fitness.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────── */}
        <section className="py-20 bg-primary">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <FadeUp>
              <h2
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                style={{
                  fontFamily: "var(--font-heading)",
                }}
              >
                {academics.cta.heading}
              </h2>
              <p className="text-white/75 text-sm md:text-base lg:text-lg mb-8 max-w-none mx-auto text-center lg:whitespace-nowrap">
                {academics.cta.subheading}
              </p>
              <button
                onClick={() => navigate("/admissions")}
                className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-4 rounded-full hover:bg-accent/90 transition-colors text-base"
              >
                {academics.cta.button}
                <ArrowRight size={18} />
              </button>
            </FadeUp>
          </div>
        </section>
      </main>
    </>
  );
}
