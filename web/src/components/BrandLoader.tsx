// Branded centered loader used for Suspense fallbacks and full-page loading states.
export function BrandLoader() {
  return (
    <div className="py-24 flex flex-col items-center justify-center gap-4">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-4 border-brand-100" />
        <div
          className="absolute inset-0 rounded-full border-4 border-brand-600 border-r-transparent animate-spin"
          style={{ animationDuration: '0.9s' }}
        />
        <div className="absolute inset-0 grid place-items-center">
          <span className="h-2 w-2 rounded-full bg-accent-600" />
        </div>
      </div>
      <div className="text-[11px] uppercase tracking-[0.22em] font-semibold text-brand-600">Loading</div>
    </div>
  );
}
