
import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Play,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { useSiteContent } from "../SiteContent";
import "./YouTube.css";

type YouTubeVideo = {
  id: string;
  title: string;
  link: string;
  thumbnail: string;
  pubDate: string;
};

const CHANNEL_ID = "UC9y8Qx2HuDQQBe6R4K47csQ";

function getVideoId(value: string): string {
  try {
    const url = new URL(value);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1);
    }

    if (url.searchParams.get("v")) {
      return url.searchParams.get("v") || "";
    }

    const embedMatch = url.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/);
    return embedMatch?.[1] || "";
  } catch {
    return "";
  }
}

function YouTubeSection() {
  const { content } = useSiteContent();

  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const youtubeUrl =
    content.youtubeUrl || "https://www.youtube.com/@MUSLIM333";

  const creatorName = content.creatorName || "MUSLIM333X";

  const loadVideos = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const feedUrl = encodeURIComponent(
        `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`
      );

      const response = await fetch(
        `https://api.rss2json.com/v1/api.json?rss_url=${feedUrl}`
      );

      if (!response.ok) {
        throw new Error("Unable to connect to YouTube.");
      }

      const result = await response.json();

      if (result.status !== "ok" || !Array.isArray(result.items)) {
        throw new Error("The video feed is temporarily unavailable.");
      }

      const latestVideos: YouTubeVideo[] = result.items
        .slice(0, 5)
        .map((item: {
          title?: string;
          link?: string;
          thumbnail?: string;
          guid?: string;
          pubDate?: string;
        }) => {
          const link = item.link || "";
          const id = getVideoId(link) || getVideoId(item.guid || "");

          return {
            id,
            title: item.title || "YouTube video",
            link,
            thumbnail:
              item.thumbnail ||
              (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ""),
            pubDate: item.pubDate || "",
          };
        })
        .filter((video: YouTubeVideo) => video.id && video.link);

      if (latestVideos.length === 0) {
        throw new Error("No videos were found on this channel.");
      }

      setVideos(latestVideos);

      setSelectedVideo((current) => {
        if (current) {
          return (
            latestVideos.find((video) => video.id === current.id) ||
            latestVideos[0]
          );
        }

        const featuredId = getVideoId(content.featuredVideoUrl || "");

        return (
          latestVideos.find((video) => video.id === featuredId) ||
          latestVideos[0]
        );
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading videos."
      );
    } finally {
      setLoading(false);
    }
  }, [content.featuredVideoUrl]);

  useEffect(() => {
    void loadVideos();

    const interval = window.setInterval(() => {
      void loadVideos();
    }, 15 * 60 * 1000);

    return () => window.clearInterval(interval);
  }, [loadVideos]);

  const selectVideo = (video: YouTubeVideo) => {
    setSelectedVideo(video);
    setIsPlaying(false);
  };

  const formatDate = (date: string) => {
    if (!date) return "LATEST UPLOAD";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "LATEST UPLOAD";
    }

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <section className="youtube-section" id="videos">
      <div className="youtube-background-glow" />

      <div className="youtube-inner">
        <div className="youtube-heading">
          <div>
            <span className="youtube-eyebrow">FROM THE CHANNEL</span>

            <h2>
              WATCH THE <strong>CONTENT.</strong>
            </h2>

            <p>
              Explore the latest videos, discover unforgettable moments
              and stay connected with everything happening on the channel.
            </p>
          </div>

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="youtube-channel-link"
          >
            VISIT YOUTUBE
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="youtube-featured">
          <div className="youtube-featured-player">
            {loading && !selectedVideo ? (
              <div className="youtube-loading">
                <RefreshCw className="youtube-loading-icon" size={25} />
                <span>LOADING VIDEOS</span>
              </div>
            ) : selectedVideo ? (
              isPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="youtube-main-play"
                  onClick={() => setIsPlaying(true)}
                  aria-label={`Play ${selectedVideo.title}`}
                  style={{
                    backgroundImage: `linear-gradient(0deg, rgba(5,5,8,.88), rgba(5,5,8,.08)), url("${selectedVideo.thumbnail}")`,
                  }}
                >
                  <span className="youtube-play-circle">
                    <Play size={25} fill="currentColor" />
                  </span>

                  <span className="youtube-main-caption">
                    <span>SELECTED VIDEO</span>
                    <strong>{selectedVideo.title}</strong>
                  </span>
                </button>
              )
            ) : (
              <div className="youtube-loading">
                <Play size={32} />
                <span>VIDEO PREVIEW UNAVAILABLE</span>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OPEN YOUTUBE CHANNEL
                  <ExternalLink size={14} />
                </a>
              </div>
            )}
          </div>

          <div className="youtube-featured-details">
            <div className="youtube-featured-label">
              <span className="youtube-featured-dot" />
              FEATURED FROM THE CHANNEL
            </div>

            <h3>
              {selectedVideo?.title || "DISCOVER THE LATEST CONTENT."}
            </h3>

            <p>
              Selected videos from {creatorName}. Choose a video below
              and press play to watch it here.
            </p>

            {selectedVideo && (
              <span className="youtube-video-date">
                {formatDate(selectedVideo.pubDate)}
              </span>
            )}

            <a
              href={selectedVideo?.link || youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-featured-external"
            >
              WATCH ON YOUTUBE
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="youtube-library-heading">
          <div>
            <span className="youtube-eyebrow">THE LATEST RELEASES</span>
            <h3>RECENT VIDEOS</h3>
          </div>

          <button
            type="button"
            className="youtube-refresh"
            onClick={() => void loadVideos()}
            disabled={loading}
          >
            <RefreshCw
              size={14}
              className={loading ? "youtube-refresh-spinning" : ""}
            />
            REFRESH
          </button>
        </div>

        {error && (
          <div className="youtube-error">
            <span>{error}</span>
            <button type="button" onClick={() => void loadVideos()}>
              TRY AGAIN
            </button>
          </div>
        )}

        {videos.length > 0 ? (
          <div className="youtube-video-grid">
            {videos.map((video, index) => (
              <button
                type="button"
                key={video.id}
                className={`youtube-video-card ${
                  selectedVideo?.id === video.id
                    ? "youtube-video-card-active"
                    : ""
                }`}
                onClick={() => selectVideo(video)}
              >
                <div className="youtube-video-thumbnail">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                  />

                  <span className="youtube-card-play">
                    <Play size={17} fill="currentColor" />
                  </span>

                  <span className="youtube-video-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="youtube-video-info">
                  <span>{formatDate(video.pubDate)}</span>
                  <h4>{video.title}</h4>
                  <span className="youtube-video-watch">
                    SELECT VIDEO
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : !loading ? (
          <div className="youtube-empty">
            <Play size={28} />
            <p>Videos are not available right now.</p>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              EXPLORE THE CHANNEL
              <ArrowUpRight size={15} />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default YouTubeSection;
