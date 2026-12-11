import type { ReactNode } from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { Link } from "react-router";
import {
  ArrowLeft,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const policySections = [
  ["1", "Information We Collect"],
  ["2", "How We Use Your Information"],
  ["3", "Consent to Contact"],
  ["4", "Children's Privacy & Parental Consent"],
  ["5", "Cookies & Tracking Technologies"],
  ["6", "Sharing & Disclosure of Information"],
  ["7", "Data Security"],
  ["8", "Third-Party Links"],
  ["9", "Intellectual Property & Acceptable Use"],
  ["10", "Your Rights & Access to Information"],
  ["11", "Changes to This Privacy Policy"],
  ["12", "Governing Law & Jurisdiction"],
  ["13", "Contact & Grievance Redressal"],
];

export default function PrivacyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://triumschool.in/privacy",
    url: "https://triumschool.in/privacy",
    name: "Privacy Policy | The Trium School",
    description:
      "Privacy Policy for The Trium School website and online services.",
    inLanguage: "en-IN",
    isPartOf: {
      "@id": "https://triumschool.in/#website",
    },
  };

  return (
    <>
      <Helmet>
        <title>Privacy Policy | The Trium School, Nashik</title>
        <meta
          name="description"
          content="Read The Trium School Privacy Policy for information about personal data collection, use, sharing, security, cookies, and your privacy rights."
        />
        <link rel="canonical" href="https://triumschool.in/privacy" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="The Trium School" />
        <meta property="og:url" content="https://triumschool.in/privacy" />
        <meta property="og:title" content="Privacy Policy | The Trium School" />
        <meta
          property="og:description"
          content="Learn how The Trium School collects, uses, protects, and manages personal information."
        />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main className="bg-[#f8fafc]">
        <section className="border-b border-primary/10 bg-primary text-white">
          <div className="container mx-auto px-6 py-16 md:py-20">
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-accent">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Legal information
              </div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                Privacy Policy
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                How The Trium School collects, uses, protects, and manages your
                personal information.
              </p>
              <p className="mt-4 text-sm font-medium text-white/60">
                Last updated: December 11, 2026
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-6 py-12 md:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm lg:sticky lg:top-28">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-primary">
                On this page
              </h2>
              <nav aria-label="Privacy Policy sections">
                <ol className="space-y-2">
                  {policySections.map(([number, title]) => (
                    <li key={number}>
                      <a
                        href={`#section-${number}`}
                        className="flex gap-3 rounded-lg px-2 py-1.5 text-sm leading-snug text-foreground/65 transition-colors hover:bg-primary/5 hover:text-primary"
                      >
                        <span className="w-5 shrink-0 font-semibold text-primary/55">
                          {number}.
                        </span>
                        <span>{title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <article className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
              <div className="border-b border-primary/10 px-6 py-7 md:px-10">
                <p className="leading-relaxed text-foreground/75">
                  Welcome to the official website of{" "}
                  <strong>The Trium School</strong> ("we," "our," or "us"), an
                  educational institution located in Makhmalabad, Nashik. We are
                  committed to safeguarding the privacy and personal information
                  of parents, guardians, students, prospective applicants, job
                  candidates, and website visitors ("you" or "User").
                </p>
                <p className="mt-4 leading-relaxed text-foreground/75">
                  By accessing or using{" "}
                  <a
                    href="https://www.triumschool.in"
                    className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
                  >
                    www.triumschool.in
                  </a>{" "}
                  (the "Website"), submitting admission enquiries, or availing
                  of any online services offered through this Website, you agree
                  to the practices described in this Privacy Policy.
                </p>
              </div>

              <div className="divide-y divide-primary/10 px-6 md:px-10">
                <PolicySection number="1" title="Information We Collect">
                  <p>
                    You may browse most sections of our Website anonymously
                    without revealing your identity. However, when you interact
                    with specific features—such as admission enquiry forms,
                    campus visit bookings, newsletter subscriptions, online fee
                    portals, or career applications—we may collect the following
                    information:
                  </p>
                  <PolicyList
                    items={[
                      [
                        "Parent/Guardian Information:",
                        " Full name, email address, phone/mobile number, residential address, and relationship to the student.",
                      ],
                      [
                        "Student Information (Submitted by Parent/Guardian):",
                        " Child's name, date of birth/age, gender, current school, and grade/academic year applied for.",
                      ],
                      [
                        "Recruitment & Career Information:",
                        " Name, contact details, educational qualifications, employment history, and CVs/resumes submitted for teaching or administrative vacancies.",
                      ],
                      [
                        "Technical & Usage Data:",
                        " IP address, browser type, device information, operating system, pages visited, referral URLs, and session duration collected automatically via cookies and analytics tools.",
                      ],
                    ]}
                  />
                </PolicySection>

                <PolicySection number="2" title="How We Use Your Information">
                  <p>
                    The personal information collected through the Website is
                    used strictly for legitimate educational, administrative,
                    and communication purposes, including:
                  </p>
                  <PolicyList
                    items={[
                      [
                        "Admissions & Onboarding:",
                        " Processing admission enquiries, scheduling campus visits or online interaction sessions, and managing enrollment for Nursery to Grade 12.",
                      ],
                      [
                        "Academic & School Operations:",
                        " Facilitating parent-school communication, event notifications, fee processing, and student support services.",
                      ],
                      [
                        "Recruitment:",
                        " Evaluating job applications and contacting shortlisted candidates for interviews and document verification.",
                      ],
                      [
                        "Website Improvement:",
                        " Analyzing aggregated, non-personally identifiable visitor trends to improve site navigation, content relevance, and user experience.",
                      ],
                    ]}
                  />
                </PolicySection>

                <PolicySection
                  number="3"
                  title="Consent to Contact (Call, SMS, Email & WhatsApp)"
                >
                  <p>
                    By submitting your contact details on{" "}
                    <strong>www.triumschool.in</strong> (including admission
                    enquiry forms, brochure downloads, or appointment bookings),
                    you represent that you are an adult (18 years or older) and
                    expressly authorize <strong>The Trium School</strong> and
                    its authorized representatives to contact you via{" "}
                    <strong>Phone Call, SMS, Email, or WhatsApp</strong>{" "}
                    regarding admissions, school events, and academic
                    updates—even if your telephone number is registered under
                    the <strong>Do Not Disturb (DND)</strong> registry.
                  </p>
                  <p className="mt-4">
                    You may opt out of promotional or informational
                    communications at any time by clicking the unsubscribe link
                    in our emails or writing to us at{" "}
                    <a
                      href="mailto:admissions@triumschool.in"
                      className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
                    >
                      admissions@triumschool.in
                    </a>
                    .
                  </p>
                </PolicySection>

                <PolicySection
                  number="4"
                  title="Children's Privacy & Parental Consent"
                >
                  <p>
                    We recognize the heightened importance of protecting
                    children's personal data in compliance with the{" "}
                    <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong>{" "}
                    of India. Our Website is intended to be used by parents,
                    legal guardians, and adults. We do not knowingly collect
                    personal data directly from children under 18 years of age
                    without verifiable parental or guardian consent.
                  </p>
                  <p className="mt-4">
                    If you believe a child has submitted personal data on our
                    Website without parental consent, please contact us
                    immediately so we can delete the information.
                  </p>
                </PolicySection>

                <PolicySection
                  number="5"
                  title="Cookies & Tracking Technologies"
                >
                  <p>
                    Our Website uses cookies and similar tracking technologies
                    to enhance browsing performance and gather broad demographic
                    analytics. Cookies are small text files stored on your
                    browser that help remember your preferences and understand
                    how visitors navigate our pages.
                  </p>
                  <PolicyList
                    items={[
                      [
                        "Session tracking:",
                        " does not link your IP address to personally identifiable information unless you voluntarily submit a form.",
                      ],
                      [
                        "Browser settings:",
                        " allow you to disable or clear cookies at any time, though certain interactive features of the Website may function less smoothly.",
                      ],
                    ]}
                  />
                </PolicySection>

                <PolicySection
                  number="6"
                  title="Sharing & Disclosure of Information"
                >
                  <p>
                    <strong>The Trium School</strong> does not sell, rent, or
                    trade your personal information to third parties for
                    commercial or marketing purposes. We may share information
                    only in the following circumstances:
                  </p>
                  <PolicyList
                    items={[
                      [
                        "Authorized Service Providers:",
                        " Trusted third-party vendors who assist us in operating our Website, school ERP/portal, SMS/email gateways, or payment processing, bound by strict confidentiality obligations.",
                      ],
                      [
                        "Legal & Regulatory Requirements:",
                        " Governmental agencies, educational authorities, or law enforcement bodies when required by applicable law, court order, or to prevent fraud, unauthorized access, or threats to campus and digital security.",
                      ],
                    ]}
                  />
                </PolicySection>

                <PolicySection number="7" title="Data Security">
                  <p>
                    We implement appropriate technical, administrative, and
                    physical safeguards—including encrypted data transmission
                    (SSL/HTTPS) and restricted access controls—to protect your
                    personal information against unauthorized access, loss,
                    misuse, or alteration. While we strive to maintain robust
                    security standards, no internet transmission is completely
                    immune to risk, and users share information at their own
                    discretion.
                  </p>
                </PolicySection>

                <PolicySection number="8" title="Third-Party Links">
                  <p>
                    Our Website may contain links to external websites (such as
                    educational portals, payment gateways, or social media
                    platforms) for your convenience.{" "}
                    <strong>The Trium School</strong> does not control and is
                    not responsible for the content, security, or privacy
                    practices of external websites. We encourage you to review
                    the privacy policies of any third-party sites you visit.
                  </p>
                </PolicySection>

                <PolicySection
                  number="9"
                  title="Intellectual Property & Acceptable Use"
                >
                  <p>
                    All content on <strong>www.triumschool.in</strong>—including
                    logos, trademarks (<em>The Trium School</em>,{" "}
                    <em>Trium Orator</em>, <em>Trium Innovator</em>), text,
                    curriculum frameworks, photographs, graphics, and
                    software—is the proprietary intellectual property of{" "}
                    <strong>The Trium School</strong>. Unauthorized reproduction,
                    scraping, distribution, or modification of Website content
                    is strictly prohibited.
                  </p>
                  <p className="mt-4">
                    Users must not upload malicious code, attempt unauthorized
                    access, or disrupt Website operations.
                  </p>
                </PolicySection>

                <PolicySection
                  number="10"
                  title="Your Rights & Access to Information"
                >
                  <p>
                    Subject to applicable Indian law, you have the right to:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-primary">
                    <li>
                      Review, update, or correct personal information you have
                      submitted to us.
                    </li>
                    <li>
                      Withdraw your consent for future communications or request
                      deletion of your enquiry records (subject to statutory
                      record-keeping requirements).
                    </li>
                  </ul>
                  <p className="mt-4">
                    To exercise these rights, please write to us using the
                    contact details below.
                  </p>
                </PolicySection>

                <PolicySection
                  number="11"
                  title="Changes to This Privacy Policy"
                >
                  <p>
                    We reserve the right to update or modify this Privacy Policy
                    at any time. Any revisions will be posted on this page with
                    an updated effective date and will apply prospectively from
                    the date of posting. Continued use of the Website following
                    changes constitutes acceptance of the revised policy.
                  </p>
                </PolicySection>

                <PolicySection
                  number="12"
                  title="Governing Law & Jurisdiction"
                >
                  <p>
                    This Privacy Policy and any disputes arising out of the use
                    of <strong>www.triumschool.in</strong> shall be governed by
                    and construed in accordance with the{" "}
                    <strong>laws of India</strong>. Subject to applicable law,
                    the <strong>courts of Nashik, Maharashtra</strong> shall
                    have exclusive jurisdiction over all matters arising from
                    this Website.
                  </p>
                </PolicySection>

                <PolicySection
                  number="13"
                  title="Contact & Grievance Redressal"
                >
                  <p>
                    If you have any questions, concerns, or data requests
                    regarding this Privacy Policy or our data handling practices,
                    please contact us:
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <ContactCard
                      icon={MapPin}
                      label="Institution"
                      value="The Trium School"
                      detail="Makhmalabad, Nashik, Maharashtra, India"
                    />
                    <ContactCard
                      icon={Phone}
                      label="Phone"
                      href="tel:18008898407"
                      value="1800-889-8407"
                    />
                    <ContactCard
                      icon={Mail}
                      label="Email"
                      href="mailto:admissions@triumschool.in"
                      value="admissions@triumschool.in"
                    />
                    <ContactCard
                      icon={Scale}
                      label="Website"
                      href="https://www.triumschool.in"
                      value="www.triumschool.in"
                    />
                  </div>
                  <p className="mt-5 text-sm text-foreground/65">
                    You may also contact{" "}
                    <a
                      href="mailto:principal@triumschool.in"
                      className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
                    >
                      principal@triumschool.in
                    </a>
                    .
                  </p>
                </PolicySection>
              </div>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}

function PolicySection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={`section-${number}`} className="scroll-mt-28 py-8 md:py-10">
      <h2 className="mb-5 flex items-start gap-3 text-xl font-bold text-primary md:text-2xl">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm text-white">
          {number}
        </span>
        <span>{title}</span>
      </h2>
      <div className="text-[15px] leading-7 text-foreground/75 md:text-base">
        {children}
      </div>
    </section>
  );
}

function PolicyList({
  items,
}: {
  items: Array<[string, string]>;
}) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map(([label, text]) => (
        <li key={label} className="relative pl-5">
          <span className="absolute left-0 top-[0.65rem] h-1.5 w-1.5 rounded-full bg-accent" />
          <strong className="text-foreground/85">{label}</strong>
          {text}
        </li>
      ))}
    </ul>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  detail,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail?: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-foreground/45">
          {label}
        </p>
        <p className="mt-1 break-words font-semibold text-primary">{value}</p>
        {detail && (
          <p className="mt-1 text-sm leading-snug text-foreground/60">{detail}</p>
        )}
      </div>
    </>
  );

  return href ? (
    <a
      href={href}
      className="flex items-start gap-3 rounded-xl border border-primary/10 bg-[#f9fbff] p-4 transition-colors hover:border-primary/25 hover:bg-primary/[0.04]"
    >
      {content}
    </a>
  ) : (
    <div className="flex items-start gap-3 rounded-xl border border-primary/10 bg-[#f9fbff] p-4">
      {content}
    </div>
  );
}
