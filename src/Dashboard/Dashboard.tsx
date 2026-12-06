
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  LayoutDashboard,
  User,
  Share2,
  Video,
  Palette,
  Image as ImageIcon,
  Search,
  X,
  LogOut,
  Save,
  Globe,
  Eye,
  RotateCcw,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  Radio,
  Monitor,
  Users,
  Clapperboard,
  BarChart3,
  MessageCircle,
  Plus,
  Trash2,
} from "lucide-react";
import { supabase } from "../supabase";
import {
  defaultSiteContent,
  useSiteContent,
  type SiteContent,
  type InstagramReel,
} from "../SiteContent";
import "./Dashboard.css";

type Section =
  | "overview"
  | "profile"
  | "socials"
  | "videos"
  | "instagram"
  | "live"
  | "setup"
  | "community"
  | "clips"
  | "statistics"
  | "design"
  | "images"
  | "seo";

type Message = {
  type: "success" | "error" | "info";
  text: string;
};

type ImageField =
  | "profileImageUrl"
  | "heroImageUrl"
  | "heroLogoUrl"
  | "seoImageUrl"
  | "gamingSetupImageUrl"
  | "communityImageUrl"
  | "clip1ImageUrl"
  | "clip2ImageUrl"
  | "clip3ImageUrl"
  | "clip4ImageUrl";

const sections: {
  id: Section;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "profile", label: "Profile", icon: User },
  { id: "socials", label: "Social Media", icon: Share2 },
  { id: "videos", label: "Videos", icon: Video },
  { id: "instagram", label: "Instagram Reels", icon: Clapperboard },
  { id: "live", label: "Live Status", icon: Radio },
  { id: "setup", label: "Gaming Setup", icon: Monitor },
  { id: "community", label: "Community", icon: Users },
  { id: "clips", label: "Latest Clips", icon: Clapperboard },
  { id: "statistics", label: "Statistics", icon: BarChart3 },
  { id: "design", label: "Website Design", icon: Palette },
  { id: "images", label: "Image Library", icon: ImageIcon },
  { id: "seo", label: "SEO Settings", icon: Search },
];

const fieldLabels: Partial<Record<keyof SiteContent, string>> = {
  creatorName: "Creator name",
  bio: "Short biography",
  heroTitle: "Hero main title",
  heroSubtitle: "Hero subtitle",
  profileDescription: "Profile description",
  kickUrl: "Kick URL",
  youtubeUrl: "YouTube URL",
  instagramUrl: "Instagram URL",
  tiktokUrl: "TikTok URL",
  discordUrl: "Discord URL",
  telegramUrl: "Telegram URL",
  stakeUrl: "Stake URL",
  featuredVideoUrl: "Featured video URL",
  profileImageUrl: "Profile image URL",
  heroImageUrl: "Hero background image URL",
  heroLogoUrl: "Hero circle logo URL",
  logoText: "Website logo",
  accentColor: "Accent color",
  backgroundColor: "Background color",
  cardColor: "Card color",
  textColor: "Text color",
  seoTitle: "SEO title",
  seoDescription: "SEO description",
  seoKeywords: "SEO keywords",
  seoImageUrl: "Social sharing image URL",
  liveTitle: "Live title",
  liveDescription: "Live description",
  gamingSetupTitle: "Gaming setup title",
  gamingSetupDescription: "Gaming setup description",
  gamingSetupImageUrl: "Gaming setup image",
  setupItem1Name: "Gaming PC name",
  setupItem1Details: "Gaming PC details",
  setupItem2Name: "Monitor name",
  setupItem2Details: "Monitor details",
  setupItem3Name: "Keyboard name",
  setupItem3Details: "Keyboard details",
  setupItem4Name: "Mouse name",
  setupItem4Details: "Mouse details",
  setupItem5Name: "Headset name",
  setupItem5Details: "Headset details",
  setupItem6Name: "Microphone name",
  setupItem6Details: "Microphone details",
  communityTitle: "Community title",
  communityDescription: "Community description",
  communityButtonText: "Community button text",
  communityImageUrl: "Community image",
  clipsTitle: "Clips title",
  clipsDescription: "Clips description",
  clip1Title: "Clip 1 title",
  clip1Url: "Clip 1 URL",
  clip1ImageUrl: "Clip 1 image",
  clip2Title: "Clip 2 title",
  clip2Url: "Clip 2 URL",
  clip2ImageUrl: "Clip 2 image",
  clip3Title: "Clip 3 title",
  clip3Url: "Clip 3 URL",
  clip3ImageUrl: "Clip 3 image",
  clip4Title: "Clip 4 title",
  clip4Url: "Clip 4 URL",
  clip4ImageUrl: "Clip 4 image",
  statisticsTitle: "Statistics title",
  stat1Label: "Statistic 1 label",
  stat1Value: "Statistic 1 value",
  stat2Label: "Statistic 2 label",
  stat2Value: "Statistic 2 value",
  stat3Label: "Statistic 3 label",
  stat3Value: "Statistic 3 value",
  stat4Label: "Statistic 4 label",
  stat4Value: "Statistic 4 value",
};

const imageFields: {
  key: ImageField;
  label: string;
  description: string;
}[] = [
  {
    key: "profileImageUrl",
    label: "Profile image",
    description: "Your main creator portrait",
  },
  {
    key: "heroImageUrl",
    label: "Hero background",
    description: "The large image behind your homepage introduction",
  },
  {
    key: "heroLogoUrl",
    label: "Hero circle logo",
    description:
      "Your custom logo inside the glowing hero circle. Transparent PNG is recommended.",
  },
  {
    key: "gamingSetupImageUrl",
    label: "Gaming setup image",
    description: "A photo of your gaming desk or full setup",
  },
  {
    key: "communityImageUrl",
    label: "Community image",
    description: "Image displayed in your community section",
  },
  {
    key: "clip1ImageUrl",
    label: "Clip 1 thumbnail",
    description: "Thumbnail for your first clip",
  },
  {
    key: "clip2ImageUrl",
    label: "Clip 2 thumbnail",
    description: "Thumbnail for your second clip",
  },
  {
    key: "clip3ImageUrl",
    label: "Clip 3 thumbnail",
    description: "Thumbnail for your third clip",
  },
  {
    key: "clip4ImageUrl",
    label: "Clip 4 thumbnail",
    description: "Thumbnail for your fourth clip",
  },
  {
    key: "seoImageUrl",
    label: "Social sharing image",
    description: "Image displayed when your website is shared",
  },
];

const urlFields: (keyof SiteContent)[] = [
  "kickUrl",
  "youtubeUrl",
  "instagramUrl",
  "tiktokUrl",
  "discordUrl",
  "telegramUrl",
  "stakeUrl",
  "featuredVideoUrl",
  "profileImageUrl",
  "heroImageUrl",
  "heroLogoUrl",
  "seoImageUrl",
  "gamingSetupImageUrl",
  "communityImageUrl",
  "clip1Url",
  "clip1ImageUrl",
  "clip2Url",
  "clip2ImageUrl",
  "clip3Url",
  "clip3ImageUrl",
  "clip4Url",
  "clip4ImageUrl",
];

const isValidWebUrl = (value: string) => {
  if (!value.trim()) return true;

  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

const isValidInstagramUrl = (value: string) => {
  if (!value.trim()) return true;

  try {
    const parsed = new URL(value.trim());
    return (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      (parsed.hostname === "instagram.com" ||
        parsed.hostname === "www.instagram.com")
    );
  } catch {
    return false;
  }
};

const getSupabaseErrorMessage = (
  error: unknown,
  fallback: string,
) => {
  if (error && typeof error === "object") {
    const err = error as {
      message?: unknown;
      details?: unknown;
      hint?: unknown;
      code?: unknown;
    };

    return (
      [
        err.message,
        err.details,
        err.hint,
        err.code ? `Code: ${err.code}` : null,
      ]
        .filter(Boolean)
        .map(String)
        .join(" | ") || fallback
    );
  }

  return typeof error === "string" ? error : fallback;
};

export default function Dashboard() {
  const { refreshContent } = useSiteContent();

  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  const [activeSection, setActiveSection] = useState<Section>("overview");
  const [form, setForm] = useState<SiteContent>({ ...defaultSiteContent });
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState<Message | null>(null);
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});
  const draftSnapshot = useRef("");
  const saveInProgress = useRef(false);

  const showMessage = (type: Message["type"], text: string) => {
    setMessage({ type, text });
  };

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;

        if (data.session?.user) {
          const { data: admin, error: adminError } =
            await supabase.rpc("is_muslim333x_admin");

          if (adminError) throw adminError;

          if (mounted) setIsAuthenticated(admin === true);
        } else if (mounted) {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Session check failed:", error);
        if (mounted) setIsAuthenticated(false);
      } finally {
        if (mounted) setCheckingAuth(false);
      }
    };

    void checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setIsOpen(true);
        setIsResettingPassword(true);
        setIsAuthenticated(false);
        setCheckingAuth(false);
        setMessage({
          type: "info",
          text: "Enter your new password below.",
        });
        return;
      }

      window.setTimeout(() => {
        if (mounted) void checkSession();
      }, 0);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      void loadDraft();
    } else {
      setDraftLoaded(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const loadDraft = async () => {
    setLoadingDraft(true);
    setDraftLoaded(false);

    try {
      const { data, error } = await supabase
        .from("site_drafts")
        .select("content, updated_at")
        .eq("id", 1)
        .maybeSingle();

      if (error) throw error;

      const loadedContent: SiteContent = data?.content
        ? {
            ...defaultSiteContent,
            ...(data.content as Partial<SiteContent>),
          }
        : { ...defaultSiteContent };

      setForm(loadedContent);
      draftSnapshot.current = JSON.stringify(loadedContent);
      setLastSaved(data?.updated_at ?? null);
      setDraftLoaded(true);
    } catch (error) {
      console.error("Draft loading failed:", error);
      showMessage(
        "error",
        getSupabaseErrorMessage(error, "Could not load your draft."),
      );
    } finally {
      setLoadingDraft(false);
    }
  };

  // Automatic draft saving
  useEffect(() => {
    if (!isAuthenticated || !draftLoaded || loadingDraft) return;

    const currentSnapshot = JSON.stringify(form);
    if (currentSnapshot === draftSnapshot.current) return;

    const timer = window.setTimeout(async () => {
      if (saveInProgress.current) return;

      saveInProgress.current = true;

      try {
        const updatedAt = new Date().toISOString();

        const { error } = await supabase
          .from("site_drafts")
          .upsert({
            id: 1,
            content: form,
            updated_at: updatedAt,
          });

        if (error) throw error;

        draftSnapshot.current = currentSnapshot;
        setLastSaved(updatedAt);
      } catch (error) {
        console.error("Automatic draft saving failed:", error);
        showMessage(
          "error",
          getSupabaseErrorMessage(error, "Automatic saving failed."),
        );
      } finally {
        saveInProgress.current = false;
      }
    }, 900);

    return () => window.clearTimeout(timer);
  }, [form, isAuthenticated, draftLoaded, loadingDraft]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setCheckingAuth(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;
      if (!data.user) throw new Error("Login failed.");

      const { data: admin, error: adminError } =
        await supabase.rpc("is_muslim333x_admin");

      if (adminError) throw adminError;

      if (admin !== true) {
        await supabase.auth.signOut();
        throw new Error(
          "This account does not have administrator access.",
        );
      }

      setIsAuthenticated(true);
      setPassword("");
      showMessage(
        "success",
        "Welcome back. Administrator access confirmed.",
      );
    } catch (error) {
      console.error("Admin login failed:", error);
      showMessage(
        "error",
        getSupabaseErrorMessage(error, "Unable to sign in."),
      );
    } finally {
      setCheckingAuth(false);
    }
  };

  // Send password recovery email
  const handleForgotPassword = async () => {
    if (!email.trim()) {
      showMessage("error", "Enter your email address first.");
      return;
    }

    setResetLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: window.location.origin,
        },
      );

      if (error) throw error;

      showMessage(
        "success",
        "Recovery email sent. Check your Gmail inbox and spam folder.",
      );
    } catch (error) {
      console.error("Password recovery email failed:", error);
      showMessage(
        "error",
        getSupabaseErrorMessage(
          error,
          "Could not send the recovery email.",
        ),
      );
    } finally {
      setResetLoading(false);
    }
  };

  // Save the new password
  const handleUpdatePassword = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (newPassword.length < 8) {
      showMessage(
        "error",
        "Your new password must contain at least 8 characters.",
      );
      return;
    }

    if (newPassword !== confirmNewPassword) {
      showMessage("error", "The passwords do not match.");
      return;
    }

    setResetLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      await supabase.auth.signOut();

      setIsAuthenticated(false);
      setIsResettingPassword(false);
      setNewPassword("");
      setConfirmNewPassword("");
      setPassword("");

      showMessage(
        "success",
        "Password updated successfully. You can now sign in.",
      );
    } catch (error) {
      console.error("Password update failed:", error);
      showMessage(
        "error",
        getSupabaseErrorMessage(
          error,
          "Could not update your password.",
        ),
      );
    } finally {
      setResetLoading(false);
    }
  };

  const handleBackToLogin = async () => {
    setResetLoading(true);

    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Could not close password recovery session:", error);
    }

    setIsResettingPassword(false);
    setNewPassword("");
    setConfirmNewPassword("");
    setMessage(null);
    setResetLoading(false);
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      showMessage("error", error.message);
      return;
    }

    setIsAuthenticated(false);
    setIsOpen(false);
    setPassword("");
    setMessage(null);
  };

  const updateField = (key: keyof SiteContent, value: string) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const updateToggle = (key: keyof SiteContent, value: boolean) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  // Instagram Reels management
  const addInstagramReel = () => {
    const newReel: InstagramReel = {
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `reel-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      title: "",
      url: "",
      thumbnail: "",
    };

    setForm((current) => ({
      ...current,
      instagramReels: [
        ...(current.instagramReels || []),
        newReel,
      ],
    }));

    showMessage("info", "New Reel added. Enter its details below.");
  };

  const updateInstagramReel = (
    id: string,
    field: keyof InstagramReel,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      instagramReels: (current.instagramReels || []).map((reel) =>
        reel.id === id ? { ...reel, [field]: value } : reel,
      ),
    }));
  };

  const removeInstagramReel = (id: string) => {
    const confirmed = window.confirm(
      "Delete this Reel from your website draft?",
    );

    if (!confirmed) return;

    setForm((current) => ({
      ...current,
      instagramReels: (current.instagramReels || []).filter(
        (reel) => reel.id !== id,
      ),
    }));

    showMessage("success", "Reel removed from your draft.");
  };

  const validateForm = () => {
    for (const key of urlFields) {
      const value = String(form[key] ?? "");

      if (!isValidWebUrl(value)) {
        if (key === "seoImageUrl") {
          setActiveSection("seo");
        } else if (
          key === "profileImageUrl" ||
          key === "heroImageUrl" ||
          key === "heroLogoUrl" ||
          key === "gamingSetupImageUrl" ||
          key === "communityImageUrl" ||
          key.endsWith("ImageUrl")
        ) {
          setActiveSection("images");
        } else if (key.startsWith("clip")) {
          setActiveSection("clips");
        } else if (key === "featuredVideoUrl") {
          setActiveSection("videos");
        } else {
          setActiveSection("socials");
        }

        showMessage(
          "error",
          `${fieldLabels[key] ?? key} must be a valid HTTP or HTTPS URL.`,
        );

        return false;
      }
    }

    for (const reel of form.instagramReels || []) {
      if (reel.url.trim() && !isValidInstagramUrl(reel.url)) {
        setActiveSection("instagram");
        showMessage(
          "error",
          `The Instagram URL for "${reel.title || "this Reel"}" must be a valid Instagram link.`,
        );
        return false;
      }

      if (reel.thumbnail.trim() && !isValidWebUrl(reel.thumbnail)) {
        setActiveSection("instagram");
        showMessage(
          "error",
          `The thumbnail URL for "${reel.title || "this Reel"}" must be a valid HTTP or HTTPS URL.`,
        );
        return false;
      }
    }

    return true;
  };

  const saveDraft = async () => {
    if (!validateForm()) return;

    setSaving(true);
    setMessage(null);

    try {
      const updatedAt = new Date().toISOString();

      const { error } = await supabase
        .from("site_drafts")
        .upsert({
          id: 1,
          content: form,
          updated_at: updatedAt,
        });

      if (error) throw error;

      draftSnapshot.current = JSON.stringify(form);
      setLastSaved(updatedAt);
      showMessage("success", "Draft saved successfully.");
    } catch (error) {
      console.error("Manual draft saving failed:", error);
      showMessage(
        "error",
        getSupabaseErrorMessage(error, "Could not save your draft."),
      );
    } finally {
      setSaving(false);
    }
  };

  const publishWebsite = async () => {
    if (!validateForm()) return;

    const confirmed = window.confirm(
      "Publish these changes to your public website? Your current published content will be replaced.",
    );

    if (!confirmed) return;

    setPublishing(true);
    setMessage(null);

    try {
      const updatedAt = new Date().toISOString();

      const { error: draftError } = await supabase
        .from("site_drafts")
        .upsert({
          id: 1,
          content: form,
          updated_at: updatedAt,
        });

      if (draftError) {
        throw new Error(
          `Draft save failed: ${getSupabaseErrorMessage(draftError, "Unknown draft error.")}`,
        );
      }

      draftSnapshot.current = JSON.stringify(form);
      setLastSaved(updatedAt);

      const { error: publishError } = await supabase
        .from("site_published")
        .upsert({
          id: 1,
          content: form,
          updated_at: updatedAt,
        });

      if (publishError) {
        throw new Error(
          `Published content update failed: ${getSupabaseErrorMessage(publishError, "Unknown publishing error.")}`,
        );
      }

      await refreshContent();
      showMessage("success", "Your website has been published successfully.");
    } catch (error) {
      console.error("PUBLISH WEBSITE ERROR:", error);
      showMessage(
        "error",
        `Publishing failed: ${getSupabaseErrorMessage(error, "Unknown publishing error.")}`,
      );
    } finally {
      setPublishing(false);
    }
  };

  const resetToDefaults = () => {
    const confirmed = window.confirm(
      "Reset all dashboard fields to their default values? This will not publish the changes.",
    );

    if (!confirmed) return;

    setForm({ ...defaultSiteContent });
    showMessage(
      "info",
      "Default values restored locally. They will be saved automatically.",
    );
  };

  const uploadImage = async (field: ImageField, file: File) => {
    if (!file.type.startsWith("image/")) {
      showMessage("error", "Please choose a valid image file.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      showMessage("error", "The image must be smaller than 20 MB.");
      return;
    }

    setUploading(field);
    setMessage(null);

    try {
      const safeName = file.name
        .normalize("NFKD")
        .replace(/[^a-zA-Z0-9._-]/g, "-")
        .replace(/-+/g, "-");

      const path = `${field}/${Date.now()}-${safeName}`;

      const { error } = await supabase.storage
        .from("muslim333x-media")
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (error) throw error;

      const { data } = supabase.storage
        .from("muslim333x-media")
        .getPublicUrl(path);

      if (!data.publicUrl) {
        throw new Error(
          "The image uploaded, but its public URL was not returned.",
        );
      }

      updateField(field, data.publicUrl);
      showMessage(
        "success",
        `${fieldLabels[field] ?? field} uploaded. It will be saved automatically to your draft.`,
      );
    } catch (error) {
      console.error("Image upload failed:", error);
      showMessage(
        "error",
        getSupabaseErrorMessage(error, "Image upload failed."),
      );
    } finally {
      setUploading(null);
    }
  };

  const handleFileChange =
    (field: ImageField) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) void uploadImage(field, file);
      event.target.value = "";
    };

  const renderInput = (
    key: keyof SiteContent,
    options?: {
      label?: string;
      placeholder?: string;
      type?: string;
      description?: string;
    },
  ) => (
    <label className="dashboard-field" key={key}>
      <span>{options?.label ?? fieldLabels[key] ?? key}</span>
      <input
        type={options?.type ?? "text"}
        value={String(form[key] ?? "")}
        placeholder={options?.placeholder ?? ""}
        onChange={(event) => updateField(key, event.target.value)}
      />
      {options?.description && <small>{options.description}</small>}
    </label>
  );

  const renderTextarea = (
    key: keyof SiteContent,
    options?: {
      label?: string;
      placeholder?: string;
      rows?: number;
      description?: string;
    },
  ) => (
    <label className="dashboard-field" key={key}>
      <span>{options?.label ?? fieldLabels[key] ?? key}</span>
      <textarea
        rows={options?.rows ?? 4}
        value={String(form[key] ?? "")}
        placeholder={options?.placeholder ?? ""}
        onChange={(event) => updateField(key, event.target.value)}
      />
      {options?.description && <small>{options.description}</small>}
    </label>
  );

  const renderToggle = (
    key: keyof SiteContent,
    label: string,
    description?: string,
  ) => (
    <label className="dashboard-toggle" key={key}>
      <span className="dashboard-toggle-copy">
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </span>
      <input
        type="checkbox"
        checked={Boolean(form[key])}
        onChange={(event) => updateToggle(key, event.target.checked)}
      />
      <span className="dashboard-toggle-track" />
    </label>
  );

  const renderColor = (key: keyof SiteContent) => (
    <label className="dashboard-color-field" key={key}>
      <span>{fieldLabels[key] ?? key}</span>
      <div className="dashboard-color-control">
        <input
          type="color"
          value={String(form[key] ?? "#000000")}
          onChange={(event) => updateField(key, event.target.value)}
        />
        <input
          type="text"
          value={String(form[key] ?? "")}
          onChange={(event) => updateField(key, event.target.value)}
        />
      </div>
    </label>
  );

  const renderImageManager = (
    field: ImageField,
    label: string,
    description: string,
  ) => (
    <div className="dashboard-image-manager" key={field}>
      <div className="dashboard-image-manager-heading">
        <div>
          <strong>{label}</strong>
          <small>{description}</small>
        </div>

        <button
          type="button"
          className="dashboard-secondary"
          onClick={() => fileInputs.current[field]?.click()}
          disabled={uploading !== null}
        >
          {uploading === field ? (
            <>
              <Loader2 size={16} className="dashboard-spin" />
              Uploading
            </>
          ) : (
            <>
              <Upload size={16} />
              Upload image
            </>
          )}
        </button>

        <input
          ref={(element) => {
            fileInputs.current[field] = element;
          }}
          type="file"
          accept="image/*"
          hidden
          onChange={handleFileChange(field)}
        />
      </div>

      {form[field] && (
        <div className="dashboard-image-preview">
          <img src={form[field]} alt={label} />
          <button
            type="button"
            className="dashboard-image-remove"
            onClick={() => updateField(field, "")}
            aria-label={`Remove ${label}`}
          >
            <X size={15} />
          </button>
        </div>
      )}

      {renderInput(field, {
        label: `${label} URL`,
        placeholder: "https://...",
        description: "Upload an image or paste an existing image URL.",
      })}
    </div>
  );

  const renderInstagramReels = () => {
    const reels = form.instagramReels || [];

    return (
      <div className="dashboard-section-content">
        <div className="dashboard-section-heading">
          <span className="dashboard-eyebrow">INSTAGRAM CONTENT STUDIO</span>
          <h2>Instagram Reels</h2>
          <p>
            Manage the Reels displayed in your website's 3D carousel.
            You can add as many Reels as you want.
          </p>
        </div>

        {renderToggle(
          "instagramReelsEnabled",
          "Show Instagram Reels section",
          "Enable or hide the entire Reels section on your public website.",
        )}

        {renderInput("instagramReelsTitle", {
          label: "Section title",
          placeholder: "INSTAGRAM REELS",
        })}

        {renderTextarea("instagramReelsDescription", {
          label: "Section description",
          rows: 3,
          placeholder: "Discover the latest moments and highlights...",
        })}

        <div className="dashboard-info">
          <Clapperboard size={20} />
          <div>
            <strong>How to add a Reel</strong>
            <p>
              Copy the Instagram Reel link and paste it below. Add a cover
              image URL to display its thumbnail in the carousel.
              The Reel opens on Instagram when visitors choose to view it.
            </p>
          </div>
        </div>

        <div className="dashboard-reels-toolbar">
          <div>
            <strong>Your Reels</strong>
            <small>
              {reels.length} Reel{reels.length === 1 ? "" : "s"} added
            </small>
          </div>

          <button
            type="button"
            className="dashboard-primary"
            onClick={addInstagramReel}
          >
            <Plus size={17} />
            Add Reel
          </button>
        </div>

        {reels.length === 0 ? (
          <div className="dashboard-reels-empty">
            <Clapperboard size={30} />
            <strong>No Reels added yet</strong>
            <p>
              Add your first Instagram Reel to start building your carousel.
            </p>
            <button
              type="button"
              className="dashboard-secondary"
              onClick={addInstagramReel}
            >
              <Plus size={16} />
              Add your first Reel
            </button>
          </div>
        ) : (
          <div className="dashboard-reels-list">
            {reels.map((reel, index) => (
              <div
                className="dashboard-item-editor dashboard-reel-editor"
                key={reel.id}
              >
                <div className="dashboard-reel-editor-heading">
                  <div>
                    <span className="dashboard-eyebrow">
                      REEL {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong>{reel.title || "Untitled Reel"}</strong>
                  </div>

                  <button
                    type="button"
                    className="dashboard-reel-delete"
                    onClick={() => removeInstagramReel(reel.id)}
                    aria-label={`Delete Reel ${index + 1}`}
                    title="Delete Reel"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <label className="dashboard-field">
                  <span>Reel title</span>
                  <input
                    type="text"
                    value={reel.title}
                    placeholder="Enter a title for this Reel"
                    onChange={(event) =>
                      updateInstagramReel(
                        reel.id,
                        "title",
                        event.target.value,
                      )
                    }
                  />
                </label>

                <label className="dashboard-field">
                  <span>Instagram Reel URL</span>
                  <input
                    type="url"
                    value={reel.url}
                    placeholder="https://www.instagram.com/reel/..."
                    onChange={(event) =>
                      updateInstagramReel(
                        reel.id,
                        "url",
                        event.target.value,
                      )
                    }
                  />
                  <small>Paste the original Instagram Reel link.</small>
                </label>

                <label className="dashboard-field">
                  <span>Cover image URL</span>
                  <input
                    type="url"
                    value={reel.thumbnail}
                    placeholder="https://..."
                    onChange={(event) =>
                      updateInstagramReel(
                        reel.id,
                        "thumbnail",
                        event.target.value,
                      )
                    }
                  />
                  <small>
                    Paste a direct image URL for the Reel's carousel cover.
                  </small>
                </label>

                {reel.thumbnail && (
                  <div className="dashboard-reel-thumbnail-preview">
                    <img
                      src={reel.thumbnail}
                      alt={reel.title || "Reel cover preview"}
                      onError={(event) => {
                        event.currentTarget.style.opacity = "0.25";
                      }}
                      onLoad={(event) => {
                        event.currentTarget.style.opacity = "1";
                      }}
                    />
                    <span>Cover preview</span>
                  </div>
                )}

                {reel.url && isValidInstagramUrl(reel.url) && (
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dashboard-reel-open-link"
                  >
                    <ExternalLink size={14} />
                    Open Reel on Instagram
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="dashboard-info">
          <CheckCircle2 size={20} />
          <div>
            <strong>Draft and publishing</strong>
            <p>
              Reels are saved automatically in your draft. They only become
              visible to visitors after you publish your website.
            </p>
          </div>
        </div>
      </div>
    );
  };

  const renderOverview = () => (
    <div className="dashboard-section-content">
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">CONTROL CENTER</span>
          <h2>Welcome back.</h2>
          <p>Manage your creator website from one place.</p>
        </div>
        <div className="dashboard-welcome-icon">
          <LayoutDashboard size={27} />
        </div>
      </div>

      <div className="dashboard-stat-grid">
        <div className="dashboard-stat-card">
          <span>Website</span>
          <strong>Active</strong>
          <small>Public website content</small>
        </div>
        <div className="dashboard-stat-card">
          <span>Editing mode</span>
          <strong>Draft</strong>
          <small>Changes are not public until published</small>
        </div>
        <div className="dashboard-stat-card">
          <span>Last saved</span>
          <strong>
            {lastSaved
              ? new Date(lastSaved).toLocaleDateString()
              : "Not saved"}
          </strong>
          <small>
            {lastSaved
              ? new Date(lastSaved).toLocaleTimeString()
              : "Save your first draft"}
          </small>
        </div>
      </div>

      <div className="dashboard-info">
        <div className="dashboard-info-icon">
          <Globe size={20} />
        </div>
        <div>
          <strong>Draft and Published content</strong>
          <p>
            Changes are saved automatically as a draft. Visitors only see your
            changes after you publish them.
          </p>
        </div>
      </div>

      <div className="dashboard-quick-actions">
        {[
          { id: "profile" as Section, label: "Edit profile", icon: User },
          { id: "live" as Section, label: "Live status", icon: Radio },
          { id: "setup" as Section, label: "Gaming setup", icon: Monitor },
          { id: "clips" as Section, label: "Manage clips", icon: Clapperboard },
          {
            id: "instagram" as Section,
            label: "Manage Reels",
            icon: Clapperboard,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              type="button"
              className="dashboard-secondary"
              key={item.id}
              onClick={() => setActiveSection(item.id)}
            >
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderPreview = () => (
    <div
      className="dashboard-live-preview"
      style={{
        backgroundColor: form.backgroundColor,
        color: form.textColor,
      }}
    >
      <div className="dashboard-preview-top">
        <span style={{ color: form.accentColor }}>
          {form.logoText || form.creatorName}
        </span>
        <span className="dashboard-preview-dot" />
      </div>

      {form.heroImageUrl && (
        <div className="dashboard-preview-image">
          <img src={form.heroImageUrl} alt="Website hero preview" />
        </div>
      )}

      <div className="dashboard-preview-content">
        <span style={{ color: form.accentColor }}>
          CREATOR / GAMER / CONTENT
        </span>
        <h3>{form.heroTitle || "Your headline goes here."}</h3>
        <p>{form.heroSubtitle || "Your introduction will appear here."}</p>
        <button
          type="button"
          style={{
            backgroundColor: form.accentColor,
            color: "#ffffff",
          }}
        >
          EXPLORE MORE
        </button>
      </div>

      <div
        className="dashboard-preview-profile"
        style={{ backgroundColor: form.cardColor }}
      >
        {form.profileImageUrl && (
          <img src={form.profileImageUrl} alt="Profile preview" />
        )}
        <div>
          <strong>{form.creatorName}</strong>
          <p>{form.bio}</p>
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    if (loadingDraft) {
      return (
        <div className="dashboard-loading">
          <Loader2 className="dashboard-spin" size={25} />
          <span>Loading your website content...</span>
        </div>
      );
    }

    switch (activeSection) {
      case "overview":
        return renderOverview();

      case "profile":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">YOUR IDENTITY</span>
              <h2>Profile settings</h2>
              <p>
                Control the main text and information on your website.
              </p>
            </div>
            {renderInput("creatorName", { placeholder: "MUSLIM333X" })}
            {renderInput("logoText", {
              label: "Website logo text",
              placeholder: "MUSLIM333X",
            })}
            {renderInput("heroTitle", {
              placeholder: "THE GAME IS ONLY THE BEGINNING.",
            })}
            {renderTextarea("heroSubtitle", {
              rows: 3,
              placeholder: "Write your homepage introduction...",
            })}
            {renderTextarea("bio", {
              label: "Short biography",
              rows: 3,
              placeholder: "A short introduction about you...",
            })}
            {renderTextarea("profileDescription", {
              label: "Full profile description",
              rows: 7,
              placeholder: "Tell visitors more about yourself...",
            })}
          </div>
        );

      case "socials":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">YOUR COMMUNITY</span>
              <h2>Social media</h2>
              <p>Update the links visitors use to find you online.</p>
            </div>
            {renderInput("kickUrl", {
              label: "Kick profile",
              placeholder: "https://kick.com/...",
            })}
            {renderInput("youtubeUrl", {
              label: "YouTube channel",
              placeholder: "https://youtube.com/@...",
            })}
            {renderInput("instagramUrl", {
              label: "Instagram profile",
              placeholder: "https://instagram.com/...",
            })}
            {renderInput("tiktokUrl", {
              label: "TikTok profile",
              placeholder: "https://tiktok.com/@...",
            })}
            {renderInput("discordUrl", {
              label: "Discord invite",
              placeholder: "https://discord.gg/...",
            })}
            {renderInput("telegramUrl", {
              label: "Telegram",
              placeholder: "https://t.me/...",
            })}
            {renderInput("stakeUrl", {
              label: "Stake link",
              placeholder: "https://stake.com/...",
            })}
          </div>
        );

      case "videos":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">CONTENT STUDIO</span>
              <h2>Videos</h2>
              <p>Set your streaming channel and featured video.</p>
            </div>
            {renderInput("kickUrl", {
              label: "Kick channel URL",
              placeholder: "https://kick.com/muslim333x",
            })}
            {renderInput("youtubeUrl", {
              label: "YouTube channel URL",
              placeholder: "https://www.youtube.com/@MUSLIM333",
            })}
            {renderInput("featuredVideoUrl", {
              label: "Featured YouTube video",
              placeholder: "Paste a YouTube video URL...",
            })}
            <div className="dashboard-info">
              <Video size={20} />
              <div>
                <strong>Video feed</strong>
                <p>
                  Your YouTube section can display recent channel uploads.
                  The featured video URL is used for the highlighted video.
                </p>
              </div>
            </div>
          </div>
        );

      case "instagram":
        return renderInstagramReels();

      case "live":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">STREAM CONTROL</span>
              <h2>Live status</h2>
              <p>
                Control the LIVE or OFFLINE status shown on your website.
              </p>
            </div>

            {renderToggle(
              "liveStatusEnabled",
              "Show live status",
              "Display the live status section on your website.",
            )}
            {renderToggle(
              "isLive",
              "I am LIVE now",
              "Turn this on when your Kick stream is live. Turn it off when you finish.",
            )}

            <div className="dashboard-live-status-preview">
              <span className={form.isLive ? "is-live" : "is-offline"} />
              <strong>{form.isLive ? "LIVE NOW" : "OFFLINE"}</strong>
              <small>Website status preview</small>
            </div>

            {renderInput("liveTitle", {
              label: "Section title",
              placeholder: "LIVE STREAM",
            })}
            {renderTextarea("liveDescription", {
              label: "Section description",
              rows: 3,
            })}
            {renderInput("kickUrl", {
              label: "Kick channel URL",
              placeholder: "https://kick.com/muslim333x",
            })}

            <div className="dashboard-info">
              <Radio size={20} />
              <div>
                <strong>Manual live status</strong>
                <p>
                  This setting is controlled from your Dashboard. It does not
                  automatically detect your Kick broadcast.
                </p>
              </div>
            </div>
          </div>
        );

      case "setup":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">YOUR GEAR</span>
              <h2>Gaming setup</h2>
              <p>
                Add the equipment you use for gaming and content creation.
              </p>
            </div>

            {renderToggle(
              "gamingSetupEnabled",
              "Show gaming setup",
              "Show or hide the entire gaming setup section.",
            )}
            {renderInput("gamingSetupTitle", {
              label: "Section title",
              placeholder: "MY GAMING SETUP",
            })}
            {renderTextarea("gamingSetupDescription", {
              label: "Section description",
              rows: 3,
            })}
            {renderImageManager(
              "gamingSetupImageUrl",
              "Gaming setup image",
              "Upload a photo of your gaming setup.",
            )}

            <div className="dashboard-subsection-heading">
              <Monitor size={19} />
              <strong>Equipment details</strong>
            </div>

            {[
              ["setupItem1Name", "setupItem1Details", "Gaming PC"],
              ["setupItem2Name", "setupItem2Details", "Monitor"],
              ["setupItem3Name", "setupItem3Details", "Keyboard"],
              ["setupItem4Name", "setupItem4Details", "Mouse"],
              ["setupItem5Name", "setupItem5Details", "Headset"],
              ["setupItem6Name", "setupItem6Details", "Microphone"],
            ].map(([nameKey, detailsKey, title]) => (
              <div className="dashboard-item-editor" key={nameKey}>
                <strong>{title}</strong>
                {renderInput(nameKey as keyof SiteContent, {
                  label: "Equipment name",
                  placeholder: `${title} model`,
                })}
                {renderInput(detailsKey as keyof SiteContent, {
                  label: "Details / model",
                  placeholder: "Brand, model or specifications",
                })}
              </div>
            ))}
          </div>
        );

      case "community":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">STAY CONNECTED</span>
              <h2>Community</h2>
              <p>
                Customize the community section and Discord invitation.
              </p>
            </div>

            {renderToggle(
              "communityEnabled",
              "Show community section",
              "Display or hide the community section.",
            )}
            {renderInput("communityTitle", {
              label: "Section title",
              placeholder: "JOIN THE COMMUNITY",
            })}
            {renderTextarea("communityDescription", {
              label: "Description",
              rows: 4,
            })}
            {renderInput("communityButtonText", {
              label: "Button text",
              placeholder: "JOIN DISCORD",
            })}
            {renderInput("discordUrl", {
              label: "Discord invite URL",
              placeholder: "https://discord.gg/...",
            })}
            {renderImageManager(
              "communityImageUrl",
              "Community image",
              "Optional image for the community section.",
            )}

            <div className="dashboard-info">
              <MessageCircle size={20} />
              <div>
                <strong>Discord community</strong>
                <p>
                  Make sure your Discord invite link is valid and allows
                  visitors to join.
                </p>
              </div>
            </div>
          </div>
        );

      case "clips":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">BEST MOMENTS</span>
              <h2>Latest clips</h2>
              <p>
                Add up to four clips with titles, links and custom thumbnails.
              </p>
            </div>

            {renderToggle(
              "clipsEnabled",
              "Show clips section",
              "Display or hide the latest clips section.",
            )}
            {renderInput("clipsTitle", {
              label: "Section title",
              placeholder: "LATEST CLIPS",
            })}
            {renderTextarea("clipsDescription", {
              label: "Section description",
              rows: 3,
            })}

            {[1, 2, 3, 4].map((number) => {
              const titleKey = `clip${number}Title` as keyof SiteContent;
              const urlKey = `clip${number}Url` as keyof SiteContent;
              const imageKey = `clip${number}ImageUrl` as ImageField;

              return (
                <div className="dashboard-item-editor" key={number}>
                  <strong>Clip {number}</strong>
                  {renderInput(titleKey, {
                    label: "Clip title",
                    placeholder: "Enter clip title",
                  })}
                  {renderInput(urlKey, {
                    label: "Clip URL",
                    placeholder: "https://...",
                  })}
                  {renderImageManager(
                    imageKey,
                    `Clip ${number} thumbnail`,
                    "Optional thumbnail image.",
                  )}
                </div>
              );
            })}
          </div>
        );

      case "statistics":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">YOUR NUMBERS</span>
              <h2>Statistics</h2>
              <p>
                Enter the statistics you want to share with your visitors.
              </p>
            </div>

            {renderToggle(
              "statisticsEnabled",
              "Show statistics section",
              "Display or hide your statistics on the website.",
            )}
            {renderInput("statisticsTitle", {
              label: "Section title",
              placeholder: "BY THE NUMBERS",
            })}

            <div className="dashboard-info">
              <BarChart3 size={20} />
              <div>
                <strong>Your statistics, your choice</strong>
                <p>
                  Enter accurate numbers yourself. Empty values can remain
                  hidden on the public website.
                </p>
              </div>
            </div>

            {[1, 2, 3, 4].map((number) => {
              const labelKey = `stat${number}Label` as keyof SiteContent;
              const valueKey = `stat${number}Value` as keyof SiteContent;

              return (
                <div className="dashboard-item-editor" key={number}>
                  <strong>Statistic {number}</strong>
                  {renderInput(labelKey, {
                    label: "Label",
                    placeholder: "e.g. FOLLOWERS",
                  })}
                  {renderInput(valueKey, {
                    label: "Value",
                    placeholder: "Enter your real number",
                  })}
                </div>
              );
            })}
          </div>
        );

      case "design":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">VISUAL IDENTITY</span>
              <h2>Website design</h2>
              <p>
                Customize your website colors and preview the result.
              </p>
            </div>

            <div className="dashboard-color-grid">
              {renderColor("accentColor")}
              {renderColor("backgroundColor")}
              {renderColor("cardColor")}
              {renderColor("textColor")}
            </div>

            <div className="dashboard-preview-heading">
              <div>
                <strong>Website preview</strong>
                <small>Preview of your current dashboard draft</small>
              </div>
              <Eye size={19} />
            </div>

            {renderPreview()}
          </div>
        );

      case "images":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">MEDIA LIBRARY</span>
              <h2>Image management</h2>
              <p>
                Upload original images directly from your computer. Images
                are not resized or compressed by this dashboard.
              </p>
            </div>

            <div className="dashboard-upload-note">
              <Upload size={19} />
              <p>
                Maximum file size: 20 MB per image. Images are uploaded to
                your Supabase Storage bucket.
              </p>
            </div>

            {imageFields.map((item) =>
              renderImageManager(
                item.key,
                item.label,
                item.description,
              ),
            )}
          </div>
        );

      case "seo":
        return (
          <div className="dashboard-section-content">
            <div className="dashboard-section-heading">
              <span className="dashboard-eyebrow">SEARCH VISIBILITY</span>
              <h2>SEO settings</h2>
              <p>
                Manage the information search engines and social platforms
                use.
              </p>
            </div>

            {renderInput("seoTitle", {
              placeholder: "MUSLIM333X | Official Website",
            })}
            {renderTextarea("seoDescription", {
              rows: 4,
              placeholder: "Describe your website in search results...",
            })}
            {renderTextarea("seoKeywords", {
              rows: 3,
              placeholder: "gaming, content creator, streaming...",
              description: "Separate keywords with commas.",
            })}
            {renderInput("seoImageUrl", {
              label: "Social sharing image URL",
              placeholder: "https://...",
            })}

            {form.seoImageUrl && (
              <div className="dashboard-seo-image">
                <span>Social sharing image preview</span>
                <img src={form.seoImageUrl} alt="SEO social preview" />
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <button
        type="button"
        className="dashboard-access"
        onClick={() => setIsOpen(true)}
      >
        <LayoutDashboard size={17} />
        <span>ADMIN DASHBOARD</span>
      </button>

      {isOpen && (
        <div
          className="dashboard-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div
            className={`dashboard-window ${
              isAuthenticated ? "dashboard-window-authenticated" : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label="Administrator dashboard"
          >
            <button
              type="button"
              className="dashboard-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close dashboard"
            >
              <X size={20} />
            </button>

            {!isAuthenticated ? (
              <div className="dashboard-login">
                <div className="dashboard-login-logo">
                  <LayoutDashboard size={27} />
                </div>

                <span className="dashboard-eyebrow">PRIVATE ACCESS</span>

                {isResettingPassword ? (
                  <>
                    <h2>New password</h2>
                    <p>
                      Create a new password for your administrator account.
                    </p>

                    <form onSubmit={handleUpdatePassword}>
                      <label className="dashboard-field">
                        <span>New password</span>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(event) =>
                            setNewPassword(event.target.value)
                          }
                          placeholder="At least 8 characters"
                          autoComplete="new-password"
                          minLength={8}
                          required
                        />
                      </label>

                      <label className="dashboard-field">
                        <span>Confirm new password</span>
                        <input
                          type="password"
                          value={confirmNewPassword}
                          onChange={(event) =>
                            setConfirmNewPassword(event.target.value)
                          }
                          placeholder="Repeat your new password"
                          autoComplete="new-password"
                          required
                        />
                      </label>

                      {message && (
                        <div
                          className={`dashboard-message ${message.type}`}
                        >
                          <AlertCircle size={17} />
                          {message.text}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="dashboard-primary dashboard-login-submit"
                        disabled={resetLoading}
                      >
                        {resetLoading ? (
                          <>
                            <Loader2
                              size={17}
                              className="dashboard-spin"
                            />
                            Updating password...
                          </>
                        ) : (
                          "UPDATE PASSWORD"
                        )}
                      </button>

                      <button
                        type="button"
                        className="dashboard-secondary"
                        onClick={() => void handleBackToLogin()}
                        disabled={resetLoading}
                      >
                        BACK TO LOGIN
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <h2>Admin login</h2>
                    <p>Sign in with your administrator account.</p>

                    <form onSubmit={handleLogin}>
                      <label className="dashboard-field">
                        <span>Email address</span>
                        <input
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="admin@example.com"
                          autoComplete="username"
                          required
                        />
                      </label>

                      <label className="dashboard-field">
                        <span>Password</span>
                        <input
                          type="password"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder="Enter your password"
                          autoComplete="current-password"
                          required
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => void handleForgotPassword()}
                        disabled={resetLoading}
                        style={{
                          background: "none",
                          border: "none",
                          color: "var(--accent-color, #c9a45c)",
                          cursor: "pointer",
                          padding: "8px 0",
                          fontSize: "13px",
                          textAlign: "right",
                          width: "100%",
                        }}
                      >
                        {resetLoading
                          ? "Sending email..."
                          : "Forgot Password?"}
                      </button>

                      {message && (
                        <div
                          className={`dashboard-message ${message.type}`}
                        >
                          <AlertCircle size={17} />
                          {message.text}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="dashboard-primary dashboard-login-submit"
                        disabled={checkingAuth}
                      >
                        {checkingAuth ? (
                          <>
                            <Loader2
                              size={17}
                              className="dashboard-spin"
                            />
                            Checking access...
                          </>
                        ) : (
                          "SIGN IN"
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            ) : (
              <div className="dashboard-layout">
                <aside className="dashboard-sidebar">
                  <div className="dashboard-brand">
                    <span className="dashboard-brand-mark">M</span>
                    <div>
                      <strong>MUSLIM333X</strong>
                      <small>CONTROL CENTER</small>
                    </div>
                  </div>

                  <div className="dashboard-sidebar-label">
                    WORKSPACE
                  </div>

                  <nav className="dashboard-nav">
                    {sections.map((section) => {
                      const Icon = section.icon;

                      return (
                        <button
                          type="button"
                          key={section.id}
                          className={
                            activeSection === section.id ? "active" : ""
                          }
                          onClick={() => {
                            setActiveSection(section.id);
                            setMessage(null);
                          }}
                        >
                          <Icon size={17} />
                          <span>{section.label}</span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="dashboard-sidebar-bottom">
                    <a
                      href="/"
                      target="_blank"
                      rel="noreferrer"
                      className="dashboard-view-site"
                    >
                      <ExternalLink size={16} />
                      View website
                    </a>

                    <button
                      type="button"
                      className="dashboard-logout"
                      onClick={() => void handleLogout()}
                    >
                      <LogOut size={17} />
                      Sign out
                    </button>
                  </div>
                </aside>

                <main className="dashboard-main">
                  <header className="dashboard-topbar">
                    <div>
                      <span className="dashboard-topbar-label">
                        ADMINISTRATION
                      </span>
                      <h1>
                        {sections.find(
                          (item) => item.id === activeSection,
                        )?.label ?? "Dashboard"}
                      </h1>
                    </div>

                    <div className="dashboard-topbar-status">
                      <span className="dashboard-status-dot" />
                      Administrator
                    </div>
                  </header>

                  <div className="dashboard-content">
                    {message && (
                      <div
                        className={`dashboard-message ${message.type}`}
                      >
                        {message.type === "success" ? (
                          <CheckCircle2 size={17} />
                        ) : (
                          <AlertCircle size={17} />
                        )}

                        <span>{message.text}</span>

                        <button
                          type="button"
                          onClick={() => setMessage(null)}
                          aria-label="Dismiss message"
                        >
                          <X size={15} />
                        </button>
                      </div>
                    )}

                    {renderSection()}
                  </div>

                  <footer className="dashboard-actions">
                    <button
                      type="button"
                      className="dashboard-secondary"
                      onClick={resetToDefaults}
                      disabled={
                        saving || publishing || uploading !== null
                      }
                    >
                      <RotateCcw size={16} />
                      Reset defaults
                    </button>

                    <div className="dashboard-action-right">
                      <button
                        type="button"
                        className="dashboard-secondary"
                        onClick={() => void saveDraft()}
                        disabled={
                          saving || publishing || uploading !== null
                        }
                      >
                        {saving ? (
                          <Loader2
                            size={16}
                            className="dashboard-spin"
                          />
                        ) : (
                          <Save size={16} />
                        )}
                        {saving ? "Saving..." : "Save draft"}
                      </button>

                      <button
                        type="button"
                        className="dashboard-primary"
                        onClick={() => void publishWebsite()}
                        disabled={
                          saving || publishing || uploading !== null
                        }
                      >
                        {publishing ? (
                          <Loader2
                            size={16}
                            className="dashboard-spin"
                          />
                        ) : (
                          <Globe size={16} />
                        )}
                        {publishing
                          ? "Publishing..."
                          : "Publish website"}
                      </button>
                    </div>
                  </footer>
                </main>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
