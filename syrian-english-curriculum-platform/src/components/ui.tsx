import type { ReactNode } from "react";
import { ENGINEER, PHONE, WA_HREF } from "../data/curriculum";

export { ENGINEER, PHONE, WA_HREF };

/* -------------------------------------------------------------------------
   WhatsApp mark — drawn as vector, used as a sticker badge everywhere.
--------------------------------------------------------------------------*/
export function WhatsAppGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

/* ------------------------------- the mark -------------------------------- */
export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="English Curriculum">
      <rect x="0.5" y="0.5" width="47" height="47" rx="9" fill="#14213a" />
      <rect x="11" y="11" width="5.5" height="26" rx="1.6" fill="#c4342b" />
      <rect x="16.5" y="11" width="18" height="5" rx="2" fill="#f7f2e7" />
      <rect x="16.5" y="21.5" width="18" height="5" rx="2" fill="#f7f2e7" />
      <rect x="16.5" y="32" width="18" height="5" rx="2" fill="#f7f2e7" />
      <circle cx="40" cy="13.5" r="3.2" fill="#e8b33a" />
    </svg>
  );
}

/* --------------------------- WhatsApp badge ------------------------------ */
type BadgeSize = "sm" | "md" | "lg";

export function WhatsAppBadge({
  size = "md",
  tone = "green",
  number = PHONE,
  className = "",
}: {
  size?: BadgeSize;
  tone?: "green" | "paper" | "ink";
  number?: string;
  className?: string;
}) {
  const sizes: Record<BadgeSize, string> = {
    sm: "gap-2 px-3 py-1.5 text-[11px]",
    md: "gap-2.5 px-4 py-2.5 text-[13px]",
    lg: "gap-4 px-6 py-4 text-base sm:text-lg",
  };
  const tones = {
    green: "bg-wa text-ink hover:bg-[#1fbe5b] ring-ink/15",
    paper: "bg-paper text-ink hover:bg-white ring-ink/15",
    ink: "bg-ink text-paper hover:bg-[#1d2f52] ring-paper/25",
  } as const;
  const glyphSize =
    size === "lg" ? "h-9 w-9" : size === "md" ? "h-6 w-6" : "h-4 w-4";

  return (
    <a
      href={WA_HREF}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center rounded-full font-semibold tracking-tight ring-1 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${sizes[size]} ${tones[tone]} ${className}`}
      aria-label={`Chat on WhatsApp with ${ENGINEER} — ${number}`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-full bg-white text-wa-dark shadow-[0_1px_0_rgba(20,33,58,.25)] transition-transform duration-300 group-hover:rotate-12 ${glyphSize}`}
      >
        <WhatsAppGlyph className="h-[62%] w-[62%]" />
      </span>
      <span className="tabular whitespace-nowrap">{number}</span>
    </a>
  );
}

/* --------------------------- teacher's red hand -------------------------- */
export function HandArrow({
  className = "h-16 w-28",
  rotate = 0,
  flip = false,
}: {
  className?: string;
  rotate?: number;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 130 74"
      className={className}
      style={{ transform: `${flip ? "scaleX(-1) " : ""}rotate(${rotate}deg)` }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12C22 3 55 1 82 14c14 7 24 19 28 33" />
      <path d="M110 47l-1-13M110 47l-13 3" />
    </svg>
  );
}

export function HandNote({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-hand text-[1.35rem] leading-none text-vermilion ${className}`}
    >
      {children}
    </span>
  );
}

/* -------------------------------- stamp ---------------------------------- */
export function Stamp({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block -rotate-[5deg] border-2 border-vermilion p-[3px] text-vermilion ${className}`}
    >
      <span className="block border border-vermilion px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em]">
        {children}
      </span>
    </span>
  );
}

/* ----------------------------- micro label ------------------------------- */
export function Micro({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`block text-[10px] font-semibold uppercase leading-none tracking-[0.3em] ${className}`}
    >
      {children}
    </span>
  );
}

/* -------------------------- contact marquee ------------------------------ */
export function ContactMarquee({ tone = "vermilion" }: { tone?: "vermilion" | "ink" }) {
  const bg = tone === "vermilion" ? "bg-vermilion text-paper" : "bg-ink text-paper";
  const dot = tone === "vermilion" ? "text-paper/55" : "text-ochre";
  const unit = (
    <span className="flex shrink-0 items-center gap-4 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.32em]">
      <span>{ENGINEER}</span>
      <span className={dot}>◆</span>
      <span className="tabular">{PHONE}</span>
      <WhatsAppGlyph className="h-3.5 w-3.5" />
      <span className={dot}>◆</span>
      <span>Grades 1 – 9</span>
      <span className={dot}>◆</span>
    </span>
  );
  return (
    <a
      href={WA_HREF}
      target="_blank"
      rel="noreferrer"
      className={`group relative block overflow-hidden ${bg}`}
      aria-label={`WhatsApp ${ENGINEER} ${PHONE}`}
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center">
                {unit}
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 opacity-50" />
    </a>
  );
}

/* ------------------------------ buttons ---------------------------------- */
export function SolidButton({
  children,
  href,
  onClick,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const cls = `inline-flex items-center gap-2.5 rounded-[3px] bg-ink px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-paper shadow-[5px_5px_0_rgba(196,52,43,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_rgba(196,52,43,0.9)] active:translate-y-0 active:shadow-[3px_3px_0_rgba(196,52,43,0.9)] ${className}`;
  if (href) {
    const internal = href.startsWith("#");
    return (
      <a
        href={href}
        {...(internal ? {} : { target: "_blank", rel: "noreferrer" })}
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
