export function OrbitSticker({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="47" fill="var(--pink)" />
      <circle cx="48" cy="49" r="32" fill="var(--ink)" />
      <circle cx="47" cy="46" r="30" fill="var(--green)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M33 54c-6-10 4-26 20-27-3 4-3 8-1 11 4-4 8-3 11 0 7 8 1 22-12 25-7 2-14-1-18-9Z" fill="var(--ink)" />
      <path d="M73 31v12m-6-6h12" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MakerBadge() {
  return (
    <svg className="maker-badge" viewBox="0 0 110 110" aria-hidden="true">
      <defs><path id="maker-orbit" d="M55 55m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
      <circle cx="55" cy="55" r="54" fill="var(--orange)" />
      <text fill="var(--ink)" textLength="239" lengthAdjust="spacing">
        <textPath href="#maker-orbit" textLength="236" lengthAdjust="spacing">BUILT FOR THE WEB • BY ALI WAJDAN • </textPath>
      </text>
      <path d="m55 39 4.6 10.4L70 54l-10.4 4.6L55 69l-4.6-10.4L40 54l10.4-4.6Z" fill="var(--ink)" />
    </svg>
  );
}

export function CursorSticker() {
  return (
    <svg className="cursor-sticker" viewBox="0 0 47 49" fill="none" aria-hidden="true">
      <path d="m11 5 26 21-13 1-5 13L11 5Z" fill="var(--blue)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M6 26 2 29m2-10H0m28-9 2-6m5 11 7-1" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
