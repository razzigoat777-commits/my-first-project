
import {
  ArrowUpRight,
  Radio,
  ExternalLink,
  Play,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useSiteContent } from "../SiteContent";
import "./LiveStream.css";

type KickStatus = {
  channel: string;
  isLive: boolean;
  title: string | null;
  viewerCount: number;
  checkedAt: string;
};

type StatusState = "checking" | "live" | "offline" | "error";

const SUPABASE_FUNCTION_URL =
  "https://kcivffdatjxylvezwxik.supabase.co/functions/v1/kick-live-status";

function LiveStream() {
  const { content } = useSiteContent();

  const kickUrl = content.kickUrl || "https://kick.com/muslim333x";

  const channelName = useMemo(() => {
    try {
      const url = new URL(kickUrl);

      if (
        url.protocol !== "https:" ||
        !["kick.com", "www.kick.com"].includes(url.hostname)
      ) {
        return "muslim333x";
      }

      return (
        url.pathname.split("/").filter(Boolean)[0] ||
        "muslim333x"
      );
    } catch {
      return "muslim333x";
    }
  }, [kickUrl]);

  const safeKickUrl = `https://kick.com/${encodeURIComponent(
    channelName
  )}`;

  // Kick player starts muted to prevent unexpected audio.
  const playerUrl = useMemo(
    () =>
      `https://player.kick.com/${encodeURIComponent(
        channelName
      )}?muted=true&autoplay=false`,
    [channelName]
  );

  const [status, setStatus] = useState<StatusState>("checking");
  const [stream, setStream] = useState<KickStatus | null>(null);

  useEffect(() => {
    let active = true;

    let intervalId: ReturnType<typeof setInterval>;

    const checkLiveStatus = async () => {
      try {
        const response = await fetch(
          `${SUPABASE_FUNCTION_URL}?channel=${encodeURIComponent(
            channelName
          )}`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Status request failed: ${response.status}`);
        }

        const data: KickStatus = await response.json();

        if (typeof data.isLive !== "boolean") {
          throw new Error("Invalid Kick status response");
        }

        if (!active) return;

        setStream(data);
        setStatus(data.isLive ? "live" : "offline");
      } catch (error) {
        console.error("Kick live status error:", error);

        if (active) {
          setStatus("error");
        }
      }
    };

    setStatus("checking");
    setStream(null);

    checkLiveStatus();

    intervalId = setInterval(checkLiveStatus, 30000);

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, [channelName]);

  const isLive = status === "live";

  const statusLabel =
    status === "live"
      ? "LIVE NOW"
      : status === "offline"
      ? "OFFLINE"
      : status === "error"
      ? "STATUS UNAVAILABLE"
      : "CHECKING";

  return (
    <section className="live-section" id="live">
      <div className="live-heading">
        <div>
          <span className="live-eyebrow">STEP INTO THE ACTION</span>

          <h2>
            LIVE ON <span>KICK.</span>
          </h2>

          <p>
            Gaming, reactions, real conversations and moments shared
            with the community. Join the stream and become part of it.
          </p>
        </div>

        <a
          href={safeKickUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="live-channel-link"
        >
          VISIT CHANNEL
          <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="live-layout">
        <div className="live-player-wrapper">
          <div className="live-player-top">
            <div className="live-player-label">
              <span
                className={`live-player-dot ${
                  isLive ? "is-live" : "is-offline"
                }`}
              />
              KICK CHANNEL
            </div>

            <span className={`live-status-label ${status}`}>
              {statusLabel}
            </span>
          </div>

          <div className="live-player">
            <iframe
              key={playerUrl}
              src={playerUrl}
              title={`${content.creatorName || "MUSLIM333X"} Kick stream`}
              allow="fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />

            <div className="live-player-overlay">
              <span>333X / BROADCAST</span>
            </div>
          </div>

          <div className="live-player-bottom">
            <span>
              {isLive
                ? "STREAM IS LIVE RIGHT NOW"
                : status === "offline"
                ? "WAITING FOR THE NEXT BROADCAST"
                : "CHECKING KICK CHANNEL"}
            </span>

            <a
              href={safeKickUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kick channel"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <aside className="live-sidebar">
          <div className="live-sidebar-icon">
            <Radio size={25} />
          </div>

          <span className="live-sidebar-label">
            THE LIVE EXPERIENCE
          </span>

          <h3>
            {isLive
              ? "THE STREAM IS LIVE."
              : "MORE THAN JUST WATCHING."}
          </h3>

          <p>
            {isLive
              ? stream?.title ||
                "The broadcast is live. Join the community and experience every moment."
              : "The stream is where gaming meets community. Share the energy, join the conversation and experience every moment together."}
          </p>

          <div className="live-feature-list">
            <div>
              <span>01</span>
              <strong>LIVE GAMEPLAY</strong>
            </div>

            <div>
              <span>02</span>
              <strong>REAL COMMUNITY</strong>
            </div>

            <div>
              <span>03</span>
              <strong>UNFILTERED MOMENTS</strong>
            </div>
          </div>

          <a
            href={safeKickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="live-join-button"
          >
            <span>
              {isLive ? "WATCH LIVE NOW" : "VISIT KICK CHANNEL"}
            </span>
            <Play size={16} fill="currentColor" />
          </a>

          <span className="live-sidebar-note">
            {isLive
              ? `${stream?.viewerCount ?? 0} VIEWERS WATCHING`
              : "FOLLOW THE CHANNEL TO CATCH THE NEXT BROADCAST."}
          </span>
        </aside>
      </div>
    </section>
  );
}

export default LiveStream;
