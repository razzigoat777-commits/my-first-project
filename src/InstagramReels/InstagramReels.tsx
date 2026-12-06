
import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  ExternalLink,
} from "lucide-react";

import { useSiteContent } from "../SiteContent";
import { supabase } from "../supabase";
import "./InstagramReels.css";

const featuredReel = {
  id: "muslim333x-featured-reel",
  title: "LATEST INSTAGRAM REEL",
  url: "https://www.instagram.com/muslim.s333/reel/DfsocZ4Idar/",
  thumbnail: "",
};

function getInstagramUrl(url: unknown): URL | null {
  if (typeof url !== "string") return null;

  try {
    const parsed = new URL(url);

    if (
      parsed.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com", "m.instagram.com"].includes(
        parsed.hostname
      ) ||
      !/^\/(reel|p|tv)\/[A-Za-z0-9_-]+\/?$/.test(parsed.pathname)
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function InstagramReels() {
  const { content } = useSiteContent();

  const [activeIndex, setActiveIndex] = useState(0);
  const [automaticCovers, setAutomaticCovers] = useState<
    Record<string, string>
  >({});

  const pointerStart = useRef<number | null>(null);

  // Prepare and remove duplicate Reel URLs.
  const reels = useMemo(() => {
    const saved = Array.isArray(content.instagramReels)
      ? content.instagramReels.filter(
          (reel) => reel && typeof reel.url === "string"
        )
      : [];

    const uniqueReels = new Map<
      string,
      typeof featuredReel | (typeof saved)[number]
    >();

    for (const reel of [featuredReel, ...saved]) {
      if (reel && reel.url && !uniqueReels.has(reel.url)) {
        uniqueReels.set(reel.url, reel);
      }
    }

    return Array.from(uniqueReels.values());
  }, [content.instagramReels]);

  // Automatically request Reel cover images.
  useEffect(() => {
    let cancelled = false;

    const reelsWithoutCovers = reels.filter(
      (reel) =>
        !reel.thumbnail &&
        !automaticCovers[reel.url]
    );

    if (reelsWithoutCovers.length === 0) return;

    const loadCovers = async () => {
      try {
        const { data, error } = await supabase.functions.invoke(
          "instagram-reel-covers",
          {
            body: {
              urls: reelsWithoutCovers.map((reel) => reel.url),
            },
          }
        );

        if (cancelled) return;

        if (error) {
          console.error("Instagram cover function error:", error);
          return;
        }

        if (!data || !Array.isArray(data.results)) {
          console.error(
            "Instagram cover function returned an invalid response:",
            data
          );
          return;
        }

        const newCovers: Record<string, string> = {};

        for (const result of data.results) {
          if (
            result?.url &&
            typeof result.thumbnail === "string" &&
            result.thumbnail.startsWith("https://")
          ) {
            newCovers[result.url] = result.thumbnail;
          }
        }

        if (!cancelled && Object.keys(newCovers).length > 0) {
          setAutomaticCovers((current) => ({
            ...current,
            ...newCovers,
          }));
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Could not load Instagram covers:", error);
        }
      }
    };

    loadCovers();

    return () => {
      cancelled = true;
    };
  }, [reels, automaticCovers]);

  const safeIndex =
    reels.length === 0
      ? 0
      : activeIndex >= reels.length
        ? 0
        : activeIndex;

  const previous = () => {
    if (reels.length <= 1) return;

    setActiveIndex((current) =>
      current === 0 ? reels.length - 1 : current - 1
    );
  };

  const next = () => {
    if (reels.length <= 1) return;

    setActiveIndex((current) =>
      current === reels.length - 1 ? 0 : current + 1
    );
  };

  const selectReel = (index: number) => {
    setActiveIndex(index);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;

    const difference = event.clientX - pointerStart.current;
    pointerStart.current = null;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) previous();
    else next();
  };

  const getCardIndex = (offset: number) =>
    reels.length === 0
      ? 0
      : (safeIndex + offset + reels.length) % reels.length;

  if (reels.length === 0) return null;

  return (
    <section className="instagram-reels-section" id="instagram-reels">
      <div className="instagram-reels-container">
        <div className="instagram-reels-heading">
          <div className="instagram-reels-heading-left">
            <span className="instagram-reels-eyebrow">
              <span className="instagram-live-dot" />
              SOCIAL MOMENTS
            </span>

            <h2>{content.instagramReelsTitle || "INSTAGRAM REELS"}</h2>

            <p>
              {content.instagramReelsDescription ||
                "Discover the latest moments and highlights."}
            </p>
          </div>

          <div className="instagram-reels-heading-icon">
            <Clapperboard size={25} />
          </div>
        </div>

        <div
          className="instagram-reels-stage"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStart.current = null;
          }}
        >
          {reels.length > 1 && (
            <button
              className="instagram-reels-arrow instagram-reels-arrow-left"
              onClick={previous}
              aria-label="Previous Reel"
              type="button"
            >
              <ChevronLeft size={25} />
            </button>
          )}

          <div className="instagram-reels-cards">
            {[-1, 0, 1].map((offset) => {
              if (reels.length === 1 && offset !== 0) return null;

              const index = getCardIndex(offset);
              const reel = reels[index];

              if (!reel) return null;

              const isActive = offset === 0;
              const parsedUrl = getInstagramUrl(reel.url);

              const savedThumbnail =
                typeof reel.thumbnail === "string"
                  ? reel.thumbnail
                  : "";

              const coverUrl =
                savedThumbnail || automaticCovers[reel.url] || "";

              return (
                <article
                  key={`${reel.id || reel.url}-${offset}`}
                  className={`instagram-reel-card ${
                    isActive ? "is-active" : ""
                  } ${
                    offset < 0
                      ? "is-left"
                      : offset > 0
                        ? "is-right"
                        : ""
                  }`}
                  onClick={() => {
                    if (!isActive) selectReel(index);
                  }}
                >
                  <div className="instagram-reel-card-inner">
                    {coverUrl ? (
                      <img
                        src={coverUrl}
                        alt={reel.title || "Instagram Reel"}
                        className="instagram-reel-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="instagram-reel-no-cover">
                        <Clapperboard size={42} />
                        <span>INSTAGRAM REEL</span>
                      </div>
                    )}

                    <div className="instagram-reel-overlay" />

                    <div className="instagram-reel-card-info">
                      <span className="instagram-reel-label">
                        <Clapperboard size={14} />
                        INSTAGRAM REEL
                      </span>

                      <h3>{reel.title || "Instagram Reel"}</h3>
                    </div>

                    {isActive && parsedUrl && (
                      <a
                        href={parsedUrl.toString()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open Reel on Instagram"
                        className="instagram-reel-cover-link"
                      />
                    )}
                  </div>

                  {isActive && parsedUrl && (
                    <div className="instagram-reel-active-actions">
                      <a
                        href={parsedUrl.toString()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="instagram-reel-original-link"
                      >
                        <Clapperboard size={17} />
                        WATCH ON INSTAGRAM
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {reels.length > 1 && (
            <button
              className="instagram-reels-arrow instagram-reels-arrow-right"
              onClick={next}
              aria-label="Next Reel"
              type="button"
            >
              <ChevronRight size={25} />
            </button>
          )}
        </div>

        <div className="instagram-reels-bottom">
          <div className="instagram-reels-counter">
            <span>{String(safeIndex + 1).padStart(2, "0")}</span>
            <span className="instagram-reels-counter-line" />
            <span>{String(reels.length).padStart(2, "0")}</span>
          </div>

          <div className="instagram-reels-dots">
            {reels.map((reel, index) => (
              <button
                key={`${reel.id || reel.url}-dot`}
                type="button"
                className={`instagram-reels-dot ${
                  index === safeIndex ? "is-active" : ""
                }`}
                onClick={() => selectReel(index)}
                aria-label={`Go to Reel ${index + 1}`}
              />
            ))}
          </div>

          <span className="instagram-reels-swipe-hint">
            DRAG TO EXPLORE
          </span>
        </div>
      </div>
    </section>
  );
}

export default InstagramReels;
