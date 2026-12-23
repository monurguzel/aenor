import Link from "next/link"
import { Logo } from "@/components/logo"
import { Separator } from "@/components/ui/separator"
import { COMPANY, POLICIES } from "@/lib/legal"
import { cn } from "@/lib/utils"

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("w-full py-6 text-sm text-muted-foreground", className)}>
      <Separator className="mb-6" />
      <div className="flex flex-wrap justify-between gap-x-12 gap-y-5">
        <div className="max-w-lg space-y-1">
          <Link href="/" aria-label="AENOR home" className="mb-3 inline-flex items-center">
            <Logo className="size-8" />
          </Link>
          <p className="font-medium text-foreground">{COMPANY.name}</p>
          <p>Hong Kong registration no. {COMPANY.registration}</p>
          <p>{COMPANY.address}</p>
          <a className="underline-offset-4 hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
        <nav aria-label="Legal and support" className="flex flex-wrap items-start gap-x-5 gap-y-3">
          {POLICIES.map((policy) => (
            <Link key={policy.slug} href={`/legal/${policy.slug}`} className="underline-offset-4 hover:text-foreground hover:underline">
              {policy.linkLabel}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mt-6 text-xs">© 2026 {COMPANY.name}. AENOR.</p>
    </footer>
  )
}

export function AuthLegalLinks() {
  return (
    <p className="max-w-sm px-4 text-center text-xs/5 text-muted-foreground">
      AENOR is operated by {COMPANY.name}. Read our{" "}
      <Link className="underline underline-offset-4" href="/legal/terms">Terms of Service</Link>,{" "}
      <Link className="underline underline-offset-4" href="/legal/privacy">Privacy Policy</Link> and{" "}
      <Link className="underline underline-offset-4" href="/legal/acceptable-use">Acceptable Use Policy</Link>.
    </p>
  )
}
