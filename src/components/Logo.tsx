export function ADPFLogo({ size = 40, variant = 'full' }: { size?: number; variant?: 'full' | 'emblem' }) {
  const emblem = (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#14503A" />
      <path d="M32 12 C37 21, 41 25, 50 30 C41 35, 37 39, 32 48 C27 39, 23 35, 14 30 C23 25, 27 21, 32 12Z" fill="#269D6A" />
      <path d="M32 17 C35 23, 38 26, 45 30 C38 34, 35 37, 32 43 C29 37, 26 34, 19 30 C26 26, 29 23, 32 17Z" fill="#9CD5B5" />
      <circle cx="32" cy="30" r="3.5" fill="#FFFFFF" />
    </svg>
  );

  if (variant === 'emblem') return emblem;

  return <div className="flex items-center gap-2.5">{emblem}</div>;
}
