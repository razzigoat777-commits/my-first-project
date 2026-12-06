
import {
  ArrowUpRight,
  BadgeCheck,
  Gamepad2,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";
import { useSiteContent } from "../SiteContent";
import "./Profile.css";

function Profile() {
  const { content } = useSiteContent();

  const creatorName = content.creatorName || "MUSLIM333X";
  const logoText = content.logoText || creatorName;

  const description =
    content.profileDescription ||
    "I'm MUSLIM333X — a content creator and streamer driven by gaming, creativity and the energy of a great community. Every stream is a new experience, every video tells a story, and every moment brings us closer.";

  const kickUrl = (() => {
    try {
      const url = new URL(
        content.kickUrl || "https://kick.com/muslim333x"
      );

      return ["http:", "https:"].includes(url.protocol)
        ? url.href
        : "https://kick.com/muslim333x";
    } catch {
      return "https://kick.com/muslim333x";
    }
  })();

  const profileImageUrl = content.profileImageUrl;

  return (
    <section className="profile-section" id="about">
      <div className="profile-topline">
        <span>02 / THE CREATOR</span>
        <span>THE STORY BEHIND THE NAME</span>
      </div>

      <div className="profile-heading">
        <span className="profile-eyebrow">
          MORE THAN A SCREEN NAME
        </span>

        <h2>
          THE PERSON
          <span> BEHIND THE BRAND.</span>
        </h2>

        <p>
          A creator, a gamer, and a community built around passion.
        </p>
      </div>

      <div className="profile-layout">
        <div className="profile-visual">
          <div className="profile-visual-glow" />
          <div className="profile-visual-grid" />

          <div className="profile-monogram">
            {profileImageUrl ? (
              <img
                src={profileImageUrl}
                alt={`${creatorName} profile`}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <span>333</span>
            )}

            {!profileImageUrl && (
              <span className="profile-monogram-label">
                {creatorName}
              </span>
            )}
          </div>

          <div className="profile-visual-index">
            CREATOR / 001
          </div>

          <div className="profile-visual-caption">
            <span>THE SIGNATURE</span>
            <strong>{logoText}</strong>
          </div>
        </div>

        <div className="profile-info">
          <div className="profile-status">
            <span className="profile-status-dot" />
            <span>CONTENT CREATOR & STREAMER</span>
          </div>

          <div className="profile-name">
            <h3>{creatorName}</h3>

            <BadgeCheck
              size={21}
              aria-label="Creator profile"
              className="profile-verified-icon"
            />
          </div>

          <span className="profile-role">
            {content.bio || "GAMING • STREAMING • CONTENT CREATION"}
          </span>

          <p className="profile-description">
            {description}
          </p>

          <div className="profile-divider" />

          <div className="profile-tags">
            <span>
              <Gamepad2 size={17} />
              GAMING
            </span>

            <span>
              <Radio size={17} />
              LIVE STREAMING
            </span>

            <span>
              <Sparkles size={17} />
              CONTENT
            </span>

            <span>
              <Users size={17} />
              COMMUNITY
            </span>
          </div>

          <div className="profile-quote">
            <span>THE MINDSET</span>

            <p>
              "It's not just about playing. It's about creating moments
              worth remembering."
            </p>
          </div>

          <a
            href={kickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-link"
            aria-label={`Discover ${creatorName} on Kick`}
          >
            <span>DISCOVER MY WORLD</span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="profile-bottomline">
        <span>BUILT THROUGH PASSION.</span>
        <span>POWERED BY COMMUNITY.</span>
      </div>
    </section>
  );
}

export default Profile;
