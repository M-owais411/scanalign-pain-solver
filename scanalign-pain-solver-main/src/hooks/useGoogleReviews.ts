import { useEffect, useState } from "react";

type GoogleReviewsData = {
  rating: number | null;
  reviewCount: number | null;
  loading: boolean;
  error: string | null;
};

type CacheShape = {
  rating: number | null;
  reviewCount: number | null;
  updatedAt: number; // epoch ms
};

const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;
const cacheKey = (placeId: string) => `googleReviews:${placeId}`;

function readCache(placeId: string): CacheShape | null {
  try {
    const raw = localStorage.getItem(cacheKey(placeId));
    return raw ? (JSON.parse(raw) as CacheShape) : null;
  } catch {
    return null;
  }
}

function writeCache(placeId: string, payload: Omit<CacheShape, "updatedAt">) {
  try {
    const blob: CacheShape = { ...payload, updatedAt: Date.now() };
    localStorage.setItem(cacheKey(placeId), JSON.stringify(blob));
  } catch {}
}

async function fetchReviews(placeId: string): Promise<{
  rating: number | null;
  reviewCount: number | null;
}> {
  const functionUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/google-reviews`;
  
  const response = await fetch(functionUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ placeId }),
  });

  if (!response.ok) {
    console.error('Failed to fetch reviews:', response.status);
    return { rating: null, reviewCount: null };
  }

  const data = await response.json();
  return {
    rating: data.rating || null,
    reviewCount: data.reviewCount || null,
  };
}

/**
 * Fast UX: show cached value immediately; refresh in background
 * only if cache is older than 10 days.
 * If server returns nulls, keep cache (never downgrade UI).
 */
export function useGoogleReviews(placeId: string) {
  const cached = typeof window !== "undefined" ? readCache(placeId) : null;

  const [state, setState] = useState<GoogleReviewsData>({
    rating: cached?.rating ?? null,
    reviewCount: cached?.reviewCount ?? null,
    loading: !cached, // instant if we have cache
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    const doFetch = async () => {
      try {
        const data = await fetchReviews(placeId);
        if (cancelled) return;

        const freshRating = (data.rating ?? state.rating ?? null) as number | null;
        const freshCount = (data.reviewCount ?? state.reviewCount ?? null) as number | null;

        // Only write if we have at least one number
        if (freshRating != null || freshCount != null) {
          writeCache(placeId, { rating: freshRating, reviewCount: freshCount });
        }

        setState({ rating: freshRating, reviewCount: freshCount, loading: false, error: null });
      } catch (e: any) {
        if (cancelled) return;
        setState((s) => ({ ...s, loading: false, error: e?.message || "Failed to load reviews" }));
      }
    };

    const now = Date.now();
    const last = cached?.updatedAt ?? 0;
    const isStale = !cached || now - last > TEN_DAYS_MS;

    if (!cached) {
      // First-ever load → blocking fetch with small spinner
      doFetch();
      return () => { cancelled = true; };
    }

    // Cached → render instantly. Refresh only if stale (no spinner).
    if (isStale) {
      doFetch(); // background refresh
    }

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placeId]);

  return state;
}
