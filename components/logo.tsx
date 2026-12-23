import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="AENOR" className={cn("flex size-10 shrink-0 items-center justify-center text-primary", className)}>
      <svg
        viewBox="440 146 465 465"
        fill="none"
        aria-hidden="true"
        className="size-full"
      >
        <path
          d="M800 406 C765 354 717 343 675 374 C632 406 614 464 585 497 C556 531 513 515 500 488 C478 450 514 387 556 327 C603 259 647 228 685 238 C738 249 754 303 748 373 C742 431 734 483 766 509 C791 531 823 520 846 498"
          stroke="currentColor"
          strokeWidth="44"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
