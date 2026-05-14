import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cookies = [
  {
    name: "Essential Cookies",
    use: "Required for authentication, security, cart/session state, and core site functionality.",
  },
  {
    name: "Performance Cookies",
    use: "Used to measure speed, feature usage, and system reliability so we can improve service quality.",
  },
  {
    name: "Preference Cookies",
    use: "Store theme settings and interface preferences for a more consistent experience.",
  },
  {
    name: "Analytics Cookies",
    use: "Help us understand page engagement and traffic trends in aggregate form.",
  },
];

export default function CodifagePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--hv-landing-bg)] font-body text-[var(--hv-landing-text)]">
        <section className="border-b border-[var(--hv-landing-border)] bg-[var(--hv-brand-soft)] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--hv-brand)]">Legal</p>
            <h1 className="mt-4 font-heading text-4xl font-black text-[var(--hv-landing-heading)] md:text-6xl">Codifage (Cookie) Policy</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--hv-landing-muted)]">
              This page explains how NameCadre uses cookies and similar technologies across product pages and account areas.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-6">
            {cookies.map((item) => (
              <article
                key={item.name}
                className="rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-7"
              >
                <h2 className="font-heading text-2xl font-bold text-[var(--hv-landing-heading)]">{item.name}</h2>
                <p className="mt-3 leading-8 text-[var(--hv-landing-muted)]">{item.use}</p>
              </article>
            ))}

            <article className="rounded-3xl border border-[var(--hv-landing-border)] bg-[var(--hv-landing-surface-strong)] p-7">
              <h2 className="font-heading text-2xl font-bold text-[var(--hv-landing-heading)]">Managing Cookies</h2>
              <p className="mt-3 leading-8 text-[var(--hv-landing-muted)]">
                You can control cookies from your browser settings. Disabling essential cookies may affect login and account features.
              </p>
            </article>

            <p className="text-sm text-[var(--hv-landing-muted)]">Last updated: May 11, 2026</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
