import Header from "@/components/Header";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "Acceptance of Terms",
    body: "By accessing and using NameCadre services, you agree to these Terms and Conditions. If you do not agree, you must stop using the services.",
  },
  {
    title: "Account Responsibilities",
    body: "You are responsible for account credentials, billing accuracy, and all activities under your account. Keep your contact details up to date.",
  },
  {
    title: "Service Usage",
    body: "You must not use services for unlawful activity, abuse, malware distribution, phishing, or unauthorized access attempts.",
  },
  {
    title: "Billing and Renewals",
    body: "Services are billed in advance. Renewal dates and prices are shown during checkout and account billing pages.",
  },
  {
    title: "Suspension and Termination",
    body: "We may suspend or terminate accounts for policy violations, abuse, non-payment, or legal compliance requirements.",
  },
  {
    title: "Limitation of Liability",
    body: "To the extent allowed by law, NameCadre is not liable for indirect or consequential damages resulting from service usage.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--hv-landing-bg)] font-body text-[var(--hv-landing-text)]">
        <section className="border-b border-[var(--hv-landing-border)] bg-[var(--hv-brand-soft)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--hv-brand)]">Legal</p>
            <h1 className="mt-4 font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-6xl">Terms and Conditions</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--hv-landing-muted)]">
              These terms govern your use of NameCadre products including hosting, domains, VPS, and related support services.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-6">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-7"
              >
                <h2 className="font-heading text-2xl font-bold text-[var(--hv-landing-heading)]">{section.title}</h2>
                <p className="mt-3 leading-8 text-[var(--hv-landing-muted)]">{section.body}</p>
              </article>
            ))}
            <p className="text-sm text-[var(--hv-landing-muted)]">Last updated: May 11, 2026</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
