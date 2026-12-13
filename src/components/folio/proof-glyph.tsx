export function ProofGlyph({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden>
    <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
    <path d="M12 2.5v19M6 9h3M6 12h3M6 15h3m6-2 2-3 2 3" />
  </svg>;
}
