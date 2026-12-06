
import { useMemo } from "react";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";

import Header from "../Header/Header";
import Profile from "../Profile/Profile";
import LiveStream from "../LiveStream/LiveStream";
import YouTubeSection from "../YouTube/YouTube";
import InstagramReels from "../InstagramReels/InstagramReels";
import Socials from "../Socials/Socials";
import Dashboard from "../Dashboard/Dashboard";

import { useSiteContent } from "../SiteContent";

import "./App.css";

function AppContent() {
  const { content } = useSiteContent();

  const creatorName =
    content.creatorName?.trim() || "MUSLIM333X";

  const kickUrl = useMemo(() => {
    try {
      const url = new URL(
        content.kickUrl || "https://kick.com/muslim333x"
      );

      if (
        url.protocol !== "https:" ||
        !["kick.com", "www.kick.com"].includes(url.hostname)
      ) {
        return "https://kick.com/muslim333x";
      }

      const channelName = url.pathname
        .split("/")
        .filter(Boolean)[0];

      if (!channelName) {
        return "https://kick.com/muslim333x";
      }

      return `https://kick.com/${encodeURIComponent(channelName)}`;
    } catch {
      return "https://kick.com/muslim333x";
    }
  }, [content.kickUrl]);

  const heroTitle =
    content.heroTitle?.trim() ||
    "THE GAME IS ONLY THE BEGINNING.";

  const heroSubtitle =
    content.heroSubtitle?.trim() ||
    "A creator's world built around gaming, content and community.";

  const logoText =
    content.logoText?.trim() || creatorName;

  const heroImageUrl = useMemo(() => {
    if (!content.heroImageUrl?.trim()) return "";

    try {
      const url = new URL(content.heroImageUrl);

      if (
        url.protocol !== "https:" &&
        url.protocol !== "http:"
      ) {
        return "";
      }

      return url.href;
    } catch {
      return "";
    }
  }, [content.heroImageUrl]);

  const heroLogoUrl = useMemo(() => {
    if (!content.heroLogoUrl?.trim()) return "";

    try {
      const url = new URL(content.heroLogoUrl);

      if (
        url.protocol !== "https:" &&
        url.protocol !== "http:"
      ) {
        return "";
      }

      return url.href;
    } catch {
      return "";
    }
  }, [content.heroLogoUrl]);

  return (
    <div className="website">
      <Header />

      <main>
        <section
          className={`hero-section ${
            heroImageUrl ? "hero-with-image" : ""
          }`}
          id="home"
          style={
            heroImageUrl
              ? {
                  backgroundImage: `linear-gradient(90deg, rgba(5,5,8,.96) 0%, rgba(5,5,8,.78) 55%, rgba(5,5,8,.5) 100%), url("${heroImageUrl}")`,
                }
              : undefined
          }
        >
          <div className="hero-grid-lines" />

          <div className="hero-topline">
            <span>INDEPENDENT CREATOR</span>
            <span>OFFICIAL WEBSITE / 2026</span>
          </div>

          <div className="hero-content">
            <div className="hero-copy">
              <span className="hero-eyebrow">
                WELCOME TO THE WORLD OF {creatorName}
              </span>

              <h1>{heroTitle}</h1>

              <p className="hero-subtitle">
                {heroSubtitle}
              </p>

              <div className="hero-buttons">
                <a
                  href={kickUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-button hero-button-primary"
                >
                  <Play size={15} fill="currentColor" />
                  ENTER THE STREAM
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="#about"
                  className="hero-button hero-button-secondary"
                >
                  EXPLORE THE WORLD
                  <ArrowDown size={16} />
                </a>
              </div>

              <div className="hero-meta">
                <span>GAMING</span>
                <span>CONTENT CREATION</span>
                <span>COMMUNITY</span>
              </div>
            </div>

            <div
              className="hero-artwork"
              aria-label={`${creatorName} logo`}
            >
              <div className="hero-artwork-glow" />

              <div className="hero-artwork-ring hero-artwork-ring-one" />

              <div className="hero-artwork-ring hero-artwork-ring-two" />

              <div className="hero-artwork-center">
                <span>THE WORLD OF</span>

                {heroLogoUrl ? (
                  <img
                    className="hero-artwork-logo"
                    src={heroLogoUrl}
                    alt={`${creatorName} logo`}
                  />
                ) : (
                  <strong>333</strong>
                )}

                <span>{creatorName}</span>
              </div>

              <span className="hero-artwork-side hero-artwork-side-left">
                EST. / CREATOR
              </span>

              <span className="hero-artwork-side hero-artwork-side-right">
                PLAY / CREATE / CONNECT
              </span>
            </div>
          </div>

          <div className="hero-bottomline">
            <span>
              MORE THAN A STREAM. A WHOLE EXPERIENCE.
            </span>

            <a href="#about">
              DISCOVER MORE <ArrowDown size={14} />
            </a>
          </div>
        </section>

        {/* SOCIAL BUTTONS DIRECTLY UNDER HERO */}
        <Socials />

        <Profile />

        <LiveStream />

        <YouTubeSection />

        <InstagramReels />

        <section className="closing-section">
          <span className="closing-eyebrow">
            THE JOURNEY CONTINUES
          </span>

          <h2>
            THIS IS <span>MY WORLD.</span>
          </h2>

          <p>
            Gaming brings us together. Content keeps the moments alive.
            The community makes it unforgettable.
          </p>

          <a
            href={kickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="closing-button"
          >
            BE PART OF IT
            <ArrowUpRight size={17} />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="footer-logo">
          {logoText}
          <span>.</span>
        </a>

        <p>BUILT AROUND GAMING. CONNECTED BY COMMUNITY.</p>

        <a href="#home" className="footer-back-top">
          BACK TO TOP <ArrowUpRight size={14} />
        </a>

        <span className="footer-copyright">
          © {new Date().getFullYear()} {creatorName}. ALL RIGHTS RESERVED.
        </span>
      </footer>

      <Dashboard />
    </div>
  );
}

export default AppContent;
