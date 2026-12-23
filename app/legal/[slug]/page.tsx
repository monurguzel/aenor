import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"
import { Logo } from "@/components/logo"
import { SiteFooter } from "@/components/site-footer"
import { Separator } from "@/components/ui/separator"
import { COMPANY, getPolicy, LEGAL_UPDATED, POLICIES } from "@/lib/legal"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return POLICIES.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const policy = getPolicy((await params).slug)
  if (!policy) return { title: "Page not found" }
  return { title: policy.title, description: policy.summary }
}

export default async function LegalPage({ params }: Props) {
  const policy = getPolicy((await params).slug)
  if (!policy) notFound()
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <header className="flex items-center justify-between gap-4 py-5">
          <Link href="/" aria-label="AENOR home"><Logo /></Link>
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeftIcon className="size-4" aria-hidden="true" /> Back to studio
          </Link>
        </header>
        <Separator />
        <main className="grid gap-8 py-10 md:grid-cols-[190px_minmax(0,1fr)] md:py-14">
          <nav aria-label="Legal pages" className="flex flex-wrap content-start gap-2 md:flex-col">
            {POLICIES.map(({ slug, linkLabel }) => (
              <Link key={slug} href={`/legal/${slug}`} aria-current={slug === policy.slug ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm hover:bg-muted hover:text-foreground ${slug === policy.slug ? "bg-muted font-medium text-primary" : "text-muted-foreground"}`}>
                {linkLabel}
              </Link>
            ))}
          </nav>
          <article className="space-y-7">
            <div className="space-y-3">
              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">{policy.title}</h1>
              <p className="text-muted-foreground">{policy.summary}</p>
              <p className="text-xs text-muted-foreground">Last updated: {LEGAL_UPDATED}</p>
            </div>
            <Separator />
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-heading text-xl font-semibold">{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-7 text-muted-foreground sm:text-base">{paragraph}</p>
                ))}
              </section>
            ))}
            <section className="space-y-2 rounded-xl border bg-card p-5 text-sm leading-6">
              <h2 className="font-heading text-lg font-semibold">{COMPANY.name}</h2>
              <p>Hong Kong registration no. {COMPANY.registration}</p>
              <p>{COMPANY.address}</p>
              <a className="text-primary underline underline-offset-4" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </section>
          </article>
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
