import Header from "@/components/Header"
import Footer from "@/components/Footer"
import GlobePulseDemo from "@/components/ui/demo"

export default function CobePulseDemoPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground dark:bg-background dark:text-foreground">
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold tracking-wide text-muted-foreground dark:border-border dark:bg-muted dark:text-muted-foreground">
                Developer Demo
              </span>
              <h1 className="mt-4 text-3xl font-heading font-semibold tracking-tight text-foreground sm:text-4xl dark:text-foreground">
                Cobe Pulse Globe
              </h1>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base dark:text-muted-foreground">
                Utility route for testing interactive globe markers, drag behavior, and theme rendering.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-card p-4 sm:p-6 dark:border-border dark:bg-card">
              <GlobePulseDemo />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
