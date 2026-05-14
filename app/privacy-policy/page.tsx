import Header from "@/components/Header";
import Footer from "@/components/Footer";

const privacySections = [
  {
    title: "Information We Collect",
    body: "We collect account, billing, service, and support data required to provide hosting, domain, and infrastructure services.",
  },
  {
    title: "How We Use Information",
    body: "We use data to deliver services, process payments, secure accounts, respond to support requests, and improve platform reliability.",
  },
  {
    title: "Data Sharing",
    body: "We do not sell personal data. We share data only with trusted processors needed for payment, infrastructure, and legal compliance.",
  },
  {
    title: "Security",
    body: "We apply technical and organizational controls to protect data, including access controls, logging, and infrastructure safeguards.",
  },
  {
    title: "Retention",
    body: "We retain data for as long as needed for service delivery, legal obligations, dispute resolution, and fraud prevention.",
  },
  {
    title: "Your Rights",
    body: "You may request access, correction, export, or deletion of eligible data by contacting support and verifying account ownership.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--hv-landing-bg)] font-body text-[var(--hv-landing-text)]">
        <section className="border-b border-[var(--hv-landing-border)] bg-[var(--hv-brand-soft)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--hv-brand)]">Legal</p>
            <h1 className="mt-4 font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-6xl">Privacy Policy</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--hv-landing-muted)]">
              This policy describes how NameCadre handles personal data when you use our websites, billing system, and hosting services.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-6">
            {privacySections.map((section) => (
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
