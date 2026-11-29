export function StaticGradientFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 75% 25%, var(--accent-soft) 0%, transparent 55%), radial-gradient(circle at 20% 80%, var(--accent-soft) 0%, transparent 50%)',
      }}
    />
  );
}
