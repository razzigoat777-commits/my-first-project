
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "./supabase";

export type InstagramReel = {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
};

export type SiteContent = {
  creatorName: string;
  bio: string;
  heroTitle: string;
  heroSubtitle: string;
  profileDescription: string;

  kickUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  discordUrl: string;
  telegramUrl: string;
  stakeUrl: string;

  featuredVideoUrl: string;
  profileImageUrl: string;
  heroImageUrl: string;
  heroLogoUrl: string;
  logoText: string;

  accentColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;

  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  seoImageUrl: string;

  // INSTAGRAM REELS
  instagramReelsEnabled: boolean;
  instagramReelsTitle: string;
  instagramReelsDescription: string;
  instagramReels: InstagramReel[];

  // LIVE STATUS
  liveStatusEnabled: boolean;
  liveStatusMode: string;
  isLive: boolean;
  liveTitle: string;
  liveDescription: string;

  // GAMING SETUP
  gamingSetupEnabled: boolean;
  gamingSetupTitle: string;
  gamingSetupDescription: string;
  gamingSetupImageUrl: string;

  setupItem1Name: string;
  setupItem1Details: string;
  setupItem2Name: string;
  setupItem2Details: string;
  setupItem3Name: string;
  setupItem3Details: string;
  setupItem4Name: string;
  setupItem4Details: string;
  setupItem5Name: string;
  setupItem5Details: string;
  setupItem6Name: string;
  setupItem6Details: string;

  // COMMUNITY
  communityEnabled: boolean;
  communityTitle: string;
  communityDescription: string;
  communityButtonText: string;
  communityImageUrl: string;

  // LATEST CLIPS
  clipsEnabled: boolean;
  clipsTitle: string;
  clipsDescription: string;

  clip1Title: string;
  clip1Url: string;
  clip1ImageUrl: string;

  clip2Title: string;
  clip2Url: string;
  clip2ImageUrl: string;

  clip3Title: string;
  clip3Url: string;
  clip3ImageUrl: string;

  clip4Title: string;
  clip4Url: string;
  clip4ImageUrl: string;

  // STATISTICS
  statisticsEnabled: boolean;
  statisticsTitle: string;

  stat1Label: string;
  stat1Value: string;

  stat2Label: string;
  stat2Value: string;

  stat3Label: string;
  stat3Value: string;

  stat4Label: string;
  stat4Value: string;
};

export const defaultSiteContent: SiteContent = {
  creatorName: "MUSLIM333X",
  bio: "Streamer • Content Creator",
  heroTitle: "THE GAME IS ONLY THE BEGINNING.",
  heroSubtitle:
    "A creator's world built around gaming, content and community.",
  profileDescription:
    "Welcome to my world. A space dedicated to gaming, creativity and the community that makes every moment worth sharing.",

  kickUrl: "https://kick.com/muslim333x",
  youtubeUrl: "https://www.youtube.com/@MUSLIM333",
  instagramUrl: "https://instagram.com/muslim.s333/",
  tiktokUrl: "https://tiktok.com/@muslim.333x",
  discordUrl: "https://discord.gg/zyq2SVsg",
  telegramUrl: "https://t.me/+Jgwtt0E10tljYjFk",
  stakeUrl: "https://stake.com/?offer=ms3&c=MS3",

  featuredVideoUrl: "",
  profileImageUrl: "",
  heroImageUrl: "",
  heroLogoUrl: "",
  logoText: "MUSLIM333X",

  accentColor: "#312E81",
  backgroundColor: "#050508",
  cardColor: "#101018",
  textColor: "#FFFFFF",

  seoTitle: "MUSLIM333X | Official Website",
  seoDescription:
    "Discover the official world of MUSLIM333X: gaming, livestreams, videos and community.",
  seoKeywords:
    "MUSLIM333X, gaming, streamer, content creator, Kick, YouTube",
  seoImageUrl: "",

  // INSTAGRAM REELS
  instagramReelsEnabled: true,
  instagramReelsTitle: "INSTAGRAM REELS",
  instagramReelsDescription:
    "Discover the latest moments, highlights and reels from Instagram.",
  instagramReels: [],

  // LIVE STATUS
  liveStatusEnabled: true,
  liveStatusMode: "manual",
  isLive: false,
  liveTitle: "LIVE STREAM",
  liveDescription:
    "Join the stream and be part of the experience.",

  // GAMING SETUP
  gamingSetupEnabled: true,
  gamingSetupTitle: "MY GAMING SETUP",
  gamingSetupDescription:
    "The gear behind the content.",
  gamingSetupImageUrl: "",

  setupItem1Name: "Gaming PC",
  setupItem1Details: "",
  setupItem2Name: "Monitor",
  setupItem2Details: "",
  setupItem3Name: "Keyboard",
  setupItem3Details: "",
  setupItem4Name: "Mouse",
  setupItem4Details: "",
  setupItem5Name: "Headset",
  setupItem5Details: "",
  setupItem6Name: "Microphone",
  setupItem6Details: "",

  // COMMUNITY
  communityEnabled: true,
  communityTitle: "JOIN THE COMMUNITY",
  communityDescription:
    "Connect with the community, meet new people and stay connected.",
  communityButtonText: "JOIN DISCORD",
  communityImageUrl: "",

  // LATEST CLIPS
  clipsEnabled: true,
  clipsTitle: "LATEST CLIPS",
  clipsDescription:
    "Watch some of the best moments and highlights.",

  clip1Title: "",
  clip1Url: "",
  clip1ImageUrl: "",

  clip2Title: "",
  clip2Url: "",
  clip2ImageUrl: "",

  clip3Title: "",
  clip3Url: "",
  clip3ImageUrl: "",

  clip4Title: "",
  clip4Url: "",
  clip4ImageUrl: "",

  // STATISTICS
  statisticsEnabled: true,
  statisticsTitle: "BY THE NUMBERS",

  stat1Label: "FOLLOWERS",
  stat1Value: "",

  stat2Label: "SUBSCRIBERS",
  stat2Value: "",

  stat3Label: "TOTAL VIEWS",
  stat3Value: "",

  stat4Label: "COMMUNITY",
  stat4Value: "",
};

type SiteContentContextType = {
  content: SiteContent;
  loading: boolean;
  refreshContent: () => Promise<void>;
};

const SiteContentContext = createContext<
  SiteContentContextType | undefined
>(undefined);

function isObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function normalizeInstagramReels(value: unknown): InstagramReel[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter(isObject)
    .map((item, index) => ({
      id:
        typeof item.id === "string" && item.id.trim()
          ? item.id
          : `instagram-reel-${index}-${Date.now()}`,
      title: typeof item.title === "string" ? item.title : "",
      url: typeof item.url === "string" ? item.url : "",
      thumbnail:
        typeof item.thumbnail === "string" ? item.thumbnail : "",
    }));
}

function normalizeSiteContent(value: unknown): SiteContent {
  if (!isObject(value)) {
    return { ...defaultSiteContent };
  }

  const normalized: Record<string, unknown> = {
    ...defaultSiteContent,
  };

  for (const key of Object.keys(defaultSiteContent)) {
    const defaultValue = normalized[key];
    const savedValue = value[key];

    if (key === "instagramReels") {
      normalized[key] = normalizeInstagramReels(savedValue);
    } else if (typeof defaultValue === "boolean") {
      normalized[key] =
        typeof savedValue === "boolean"
          ? savedValue
          : defaultValue;
    } else if (typeof savedValue === "string") {
      normalized[key] = savedValue;
    }
  }

  return normalized as SiteContent;
}

function updateMeta(
  attribute: "name" | "property",
  key: string,
  value: string
) {
  if (typeof document === "undefined") return;

  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = value;
}

function removeMeta(
  attribute: "name" | "property",
  key: string
) {
  if (typeof document === "undefined") return;

  const element = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  element?.remove();
}

function getSafeImageUrl(value: string): string {
  if (!value.trim()) return "";

  try {
    const url = new URL(value);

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
}

export function SiteContentProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [content, setContent] = useState<SiteContent>({
    ...defaultSiteContent,
  });

  const [loading, setLoading] = useState(true);

  const refreshContent = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("site_published")
        .select("content")
        .eq("id", 1)
        .maybeSingle();

      if (error) throw error;

      if (data?.content) {
        setContent(normalizeSiteContent(data.content));
      } else {
        setContent({ ...defaultSiteContent });
      }
    } catch (error) {
      console.error(
        "Unable to load published site content:",
        error
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshContent();
  }, [refreshContent]);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const title =
      content.seoTitle.trim() || content.creatorName;

    const description =
      content.seoDescription.trim() ||
      defaultSiteContent.seoDescription;

    const keywords =
      content.seoKeywords.trim() ||
      defaultSiteContent.seoKeywords;

    const imageUrl = getSafeImageUrl(
      content.seoImageUrl || content.heroImageUrl
    );

    document.title = title;

    updateMeta("name", "description", description);
    updateMeta("name", "keywords", keywords);

    updateMeta(
      "name",
      "theme-color",
      content.backgroundColor ||
        defaultSiteContent.backgroundColor
    );

    updateMeta("property", "og:type", "website");
    updateMeta("property", "og:title", title);
    updateMeta("property", "og:description", description);

    updateMeta("name", "twitter:card", "summary_large_image");
    updateMeta("name", "twitter:title", title);
    updateMeta("name", "twitter:description", description);

    if (imageUrl) {
      updateMeta("property", "og:image", imageUrl);
      updateMeta("name", "twitter:image", imageUrl);
    } else {
      removeMeta("property", "og:image");
      removeMeta("name", "twitter:image");
    }

    const root = document.documentElement;

    root.style.setProperty(
      "--site-accent",
      content.accentColor || defaultSiteContent.accentColor
    );

    root.style.setProperty(
      "--site-background",
      content.backgroundColor ||
        defaultSiteContent.backgroundColor
    );

    root.style.setProperty(
      "--site-card",
      content.cardColor || defaultSiteContent.cardColor
    );

    root.style.setProperty(
      "--site-text",
      content.textColor || defaultSiteContent.textColor
    );
  }, [content]);

  const value = useMemo(
    () => ({
      content,
      loading,
      refreshContent,
    }),
    [content, loading, refreshContent]
  );

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);

  if (!context) {
    throw new Error(
      "useSiteContent must be used inside SiteContentProvider."
    );
  }

  return context;
}
