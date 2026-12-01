import { ArrowUp } from "lucide-react";
import { brand, footer, navLinks, socials } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SmartImage } from "./SmartImage";
import { socialIcons } from "./Contact";
import { MotionBackdrop } from "./MotionBackdrop";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-royal-deep text-primary-foreground dark:text-foreground">
      <MotionBackdrop variant="band" className="opacity-50" />
      <div data-reveal-stagger className="relative mx-auto grid max-w-6xl gap-10 px-5 py-12 md:py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <SmartImage src={brand.logo} alt={`${brand.name} logo`} className="float-soft mb-4 h-14 w-14 object-contain" loading="lazy" fallback={null} />
          <p className="font-display text-2xl font-extrabold">{brand.name}</p>
          <p className="mt-2 text-xs font-bold tracking-[0.18em] text-magenta">{brand.tagline}</p>
          <p className="mt-4 max-w-xs text-sm opacity-80">{footer.statement}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-bold tracking-wide md:grid-cols-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="inline-block opacity-85 transition-[color,opacity,translate] duration-300 hover:translate-x-1 hover:text-magenta hover:opacity-100">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid grid-cols-2 gap-2 text-sm font-semibold md:grid-cols-1 md:gap-2.5" aria-label="Social links">
          {socials.map((s) => {
            const Icon = socialIcons[s.id];
            return (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center gap-2 rounded-xl border border-primary-foreground/15 px-3 py-2 opacity-85 md:inline-flex md:border-0 md:p-0 transition-[color,opacity,translate] duration-300 hover:translate-x-1 hover:text-magenta hover:opacity-100"
                >
                  <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-125" aria-hidden />
                  <span className="min-w-0 leading-tight">{s.platform}</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="relative border-t border-primary-foreground/15 dark:border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pb-20 pt-5 text-sm sm:pb-5 opacity-80">
          <p>{footer.copyright}</p>
          <Button asChild variant="ghost" size="iconLg" className="hover:bg-primary-foreground/10 hover:text-current">
            <a href="#home" aria-label="Back to top">
              <ArrowUp aria-hidden className="group-hover/btn:-translate-y-1" />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
