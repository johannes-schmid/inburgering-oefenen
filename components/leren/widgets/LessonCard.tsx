type Props = {
  /** Small label above the title. */
  kicker?: string;
  title: string;
  /** Optional extra row inside the card header (e.g. a "seen 3/8" meter). */
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
};

/** Shared shell for every interactive lesson: a white card with a header. */
export default function LessonCard({ kicker = 'Interactieve les', title, headerExtra, children }: Props) {
  return (
    <div className="rounded-3xl overflow-hidden bg-white shadow-sm mb-5">
      <div className="px-5 pt-5 pb-3 border-b" style={{ borderColor: 'var(--color-outline-variant)' }}>
        <p className="text-xs font-bold mb-0.5" style={{ color: 'var(--color-primary)' }}>{kicker}</p>
        <p className="text-sm font-bold" style={{ color: 'var(--color-on-surface)' }}>{title}</p>
        {headerExtra}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
