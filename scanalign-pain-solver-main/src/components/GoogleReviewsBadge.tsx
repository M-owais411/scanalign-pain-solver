import { useGoogleReviews } from "@/hooks/useGoogleReviews";

function labelFromRating(r: number | null) {
  if (r == null) return "EXCELLENT"; // default label
  if (r >= 4.6) return "EXCELLENT";
  if (r >= 4.2) return "GREAT";
  if (r >= 3.6) return "GOOD";
  if (r >= 3.0) return "FAIR";
  return "POOR";
}

// ⭐ Star component
function Stars({ rating = 5 }: { rating?: number }) {
  const rounded = Math.round(rating * 2) / 2;
  const full = Math.floor(rounded);
  const half = rounded - full === 0.5;

  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {Array.from({ length: 5 }, (_, i) => {
        // FULL STAR
        if (i < full) {
          return (
            <svg key={i} viewBox="0 0 20 20" className="h-4 w-4">
              <path
                fill="currentColor"
                d="M10 1.6l2.6 5.2 5.8.8-4.2 4.1 1 5.8L10 14.9 4.8 17.5l1-5.8-4.2-4.1 5.8-.8L10 1.6z"
              />
            </svg>
          );
        }

        // HALF STAR
        if (i === full && half) {
          return (
            <svg key={i} viewBox="0 0 20 20" className="h-4 w-4">
              <clipPath id={`clip-left-${i}`}>
                <rect x="0" y="0" width="10" height="20" />
              </clipPath>
              <path
                fill="currentColor"
                clipPath={`url(#clip-left-${i})`}
                d="M10 1.6l2.6 5.2 5.8.8-4.2 4.1 1 5.8L10 14.9 4.8 17.5l1-5.8-4.2-4.1 5.8-.8L10 1.6z"
              />
              <path
                d="M10 1.6l2.6 5.2 5.8.8-4.2 4.1 1 5.8L10 14.9 4.8 17.5l1-5.8-4.2-4.1 5.8-.8L10 1.6z"
                fill="none"
                stroke="currentColor"
                className="text-slate-400"
                strokeWidth="1"
              />
            </svg>
          );
        }

        // EMPTY STAR
        return (
          <svg key={i} viewBox="0 0 20 20" className="h-4 w-4">
            <path
              d="M10 1.6l2.6 5.2 5.8.8-4.2 4.1 1 5.8L10 14.9 4.8 17.5l1-5.8-4.2-4.1 5.8-.8L10 1.6z"
              fill="none"
              stroke="currentColor"
              className="text-slate-300"
              strokeWidth="1"
            />
          </svg>
        );
      })}
    </div>
  );
}

// 🟢 Google "G" Icon
function IconGoogleG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={"w-4 h-4 shrink-0 translate-y-[1px] " + className}
      aria-hidden="true"
      focusable="false"
    >
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.69 1.22 9.18 3.6l6.83-6.83C35.85 2.45 30.32 0 24 0 14.62 0 6.44 5.45 2.56 13.36l7.91 6.14C12.2 13.59 17.62 9.5 24 9.5z" />
      <path fill="#34A853" d="M46.98 24.55c0-1.6-.14-3.13-.39-4.63H24v9.26h13.03c-.56 2.9-2.24 5.36-4.75 7.05l7.37 5.72c4.32-3.98 6.83-9.86 6.83-17.4z" />
      <path fill="#4A90E2" d="M9.47 28.5c-1.08-3.24-1.08-6.77 0-10l-7.91-6.14C-.79 18.24-.79 29.76 1.56 37.64l7.91-6.14z" />
      <path fill="#FBBC05" d="M24 48c6.32 0 11.85-2.07 15.8-5.63l-7.37-5.72c-2.04 1.37-4.65 2.17-8.43 2.17-6.38 0-11.8-4.09-13.53-9.99l-7.91 6.14C6.44 42.55 14.62 48 24 48z" />
    </svg>
  );
}

// ⭐ Main component
export default function GoogleReviewsBadge({
  placeId,
  className = "",
}: {
  placeId: string;
  className?: string;
}) {
  const { rating, reviewCount, loading } = useGoogleReviews(placeId);
  const label = labelFromRating(rating);
  const safeRating = rating ?? 5;
  const safeCount = reviewCount ?? 0;

  return (
    <div
      className={
        "inline-flex items-center gap-3 text-slate-900 " + className
      }
      aria-live="polite"
    ><IconGoogleG />
      {/* Rating Label */}
      <span className="font-semibold tracking-wide uppercase text-[13px] sm:text-sm">
        {label}
      </span>

      {/* Stars */}
      <Stars rating={safeRating} />

      {/* Reviews count and Google Icon */}
      <div className="flex items-baseline gap-2 text-sm text-slate-700">
       
        <span className="tabular-nums">{safeCount.toLocaleString()}</span>
        <span className="text-slate-500">reviews</span>
        
      </div>

      {loading && (
        <span className="sr-only">Loading latest Google reviews…</span>
      )}
    </div>
  );
}
