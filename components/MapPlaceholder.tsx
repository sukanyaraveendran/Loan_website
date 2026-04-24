export function MapPlaceholder() {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-brand-red-900/10 bg-gradient-to-br from-red-50 to-amber-50/80 shadow-inner"
      role="img"
      aria-label="Map showing office location — replace embed with your Google Maps iframe"
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
        <p className="font-display text-lg font-semibold text-brand-red-800">
          Google Maps
        </p>
        <p className="max-w-sm text-sm text-brand-muted">
          Paste your embed URL from Google Maps → Share → Embed a map into an
          iframe here for a live map.
        </p>
      </div>
    </div>
  );
}
