
import { ArrowUpRight } from "lucide-react";
import { useSiteContent } from "../SiteContent";
import "./Socials.css";

type SocialPlatform =
  | "instagram"
  | "youtube"
  | "tiktok"
  | "discord"
  | "telegram"
  | "kick"
  | "stake";

type SocialItem = {
  platform: SocialPlatform;
  name: string;
  handle: string;
  description: string;
  url: string;
};

function SocialLogo({ platform }: { platform: SocialPlatform }) {
  const common = {
    width: 25,
    height: 25,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (platform) {
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      );

    case "youtube":
      return (
        <svg {...common}>
          <path d="M21 7.5a2.7 2.7 0 0 0-1.9-1.9C17.4 5.1 12 5.1 12 5.1s-5.4 0-7.1.5A2.7 2.7 0 0 0 3 7.5 28 28 0 0 0 2.5 12a28 28 0 0 0 .5 4.5 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.1.5 7.1.5s5.4 0 7.1-.5a2.7 2.7 0 0 0 1.9-1.9 28 28 0 0 0 .5-4.5 28 28 0 0 0-.5-4.5Z" />
          <path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" />
        </svg>
      );

    case "tiktok":
      return (
        <svg {...common}>
          <path d="M14 3v11.2a4.1 4.1 0 1 1-3.5-4.05" />
          <path d="M14 3c.5 3 2.2 4.7 5 5" />
        </svg>
      );

    case "discord":
      return (
        <svg {...common}>
          <path d="M7 7.5A13 13 0 0 1 12 6.5a13 13 0 0 1 5 1l2 9a12 12 0 0 1-3.5 1.5l-.8-1.3" />
          <path d="M5 16.5a12 12 0 0 0 3.5 1.5l.8-1.3" />
          <path d="M7 7.5 5 16.5" />
          <circle cx="9" cy="12" r="1" fill="currentColor" />
          <circle cx="15" cy="12" r="1" fill="currentColor" />
        </svg>
      );

    case "telegram":
      return (
        <svg {...common}>
          <path d="m21 3-7.2 18-3.6-7.2L3 10.2 21 3Z" />
          <path d="m10.2 13.8 4.5-4.5" />
        </svg>
      );

    case "kick":
      return (
        <svg {...common}>
          <path d="M5 4h5v6l5-6h5l-6 8 6 8h-5l-5-6v6H5V4Z" />
        </svg>
      );

    case "stake":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5c-.7-.7-1.8-1-3.2-1-1.7 0-2.8.8-2.8 2s1 1.7 2.8 2c1.8.3 2.8.8 2.8 2s-1.1 2-2.9 2c-1.4 0-2.6-.4-3.4-1.2" />
        </svg>
      );
  }
}

function Socials() {
  const { content } = useSiteContent();

  const socials: SocialItem[] = [
    {
      platform: "kick",
      name: "KICK",
      handle: "MUSLIM333X",
      description: "LIVE STREAMING & GAMING",
      url: content.kickUrl || "https://kick.com/muslim333x",
    },
    {
      platform: "youtube",
      name: "YOUTUBE",
      handle: "@MUSLIM333",
      description: "VIDEOS & SHORTS",
      url: content.youtubeUrl || "https://www.youtube.com/@MUSLIM333",
    },
    {
      platform: "instagram",
      name: "INSTAGRAM",
      handle: "@muslim.s333",
      description: "POSTS & REELS",
      url: content.instagramUrl || "https://instagram.com/muslim.s333/",
    },
    {
      platform: "tiktok",
      name: "TIKTOK",
      handle: "@muslim.333x",
      description: "SHORT VIDEOS",
      url: content.tiktokUrl || "https://tiktok.com/@muslim.333x",
    },
    {
      platform: "discord",
      name: "DISCORD",
      handle: "COMMUNITY",
      description: "CHAT & CONNECT",
      url: content.discordUrl || "https://discord.gg/zyq2SVsg",
    },
    {
      platform: "telegram",
      name: "TELEGRAM",
      handle: "OFFICIAL CHANNEL",
      description: "NEWS & UPDATES",
      url: content.telegramUrl || "https://t.me/+Jgwtt0E10tljYjFk",
    },
    {
      platform: "stake",
      name: "STAKE",
      handle: "OFFICIAL PARTNER",
      description: "PARTNER LINK",
      url: content.stakeUrl || "https://stake.com/?offer=ms3&c=MS3",
    },
  ];

  const safeSocials = socials.filter((social) => {
    try {
      const parsedUrl = new URL(social.url);

      return (
        (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") &&
        parsedUrl.hostname.includes(".")
      );
    } catch {
      return false;
    }
  });

  return (
    <section className="socials-section" id="socials">
      <div className="socials-background-glow" />

      <div className="socials-inner">
        <div className="socials-topline">
          <span>05 / CONNECT WITH ME</span>
          <span>ONE COMMUNITY. EVERYWHERE.</span>
        </div>

        <div className="socials-heading">
          <span className="socials-eyebrow">
            YOUR NEXT DESTINATION
          </span>

          <h2>
            THE <span>COMMUNITY.</span>
          </h2>

          <p>
            Choose your platform and explore the MUSLIM333X universe.
          </p>
        </div>

        <div className="socials-console-label">
          <span className="console-live-dot" />
          <span>MEDIA & SOCIAL HUB</span>
          <span className="console-label-right">
            SELECT YOUR PLATFORM
          </span>
        </div>

        <div className="socials-grid">
          {safeSocials.map((social, index) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`social-tile social-${social.platform}`}
              aria-label={`Visit ${social.name}: ${social.handle}`}
            >
              <div className="social-tile-icon">
                <SocialLogo platform={social.platform} />
              </div>

              <div className="social-tile-info">
                <span className="social-tile-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <strong>{social.name}</strong>

                <small>{social.description}</small>
              </div>

              <ArrowUpRight
                className="social-tile-arrow"
                size={17}
              />
            </a>
          ))}
        </div>

        <div className="socials-bottom">
          <div>
            <span className="socials-bottom-line" />
            <p>THE COMMUNITY MAKES THE JOURNEY.</p>
          </div>

          <span>THANK YOU FOR BEING HERE.</span>
        </div>
      </div>
    </section>
  );
}

export default Socials;
