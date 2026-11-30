import { useClerk, useUser } from "@clerk/chrome-extension";
import { useEffect, useMemo, useState } from "react";

declare const browser: typeof chrome | undefined;

const PROFILE_LIMIT = 10;
const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://linkshunter.vercel.app"
    : "http://localhost:3000";

function getExtensionApi(): typeof chrome {
  return typeof browser === "undefined" ? chrome : (browser as typeof chrome);
}

type CaptureStatus = {
  state: "idle" | "running" | "completed" | "failed";
  message: string;
  completed?: number;
  total?: number;
};

type CapturedProfile = {
  first_name: string;
  last_name: string;
  headline: string;
  current_company: string;
  location: string;
  profile_url: string;
};

const initialStatus: CaptureStatus = {
  state: "idle",
  message: "Ready to capture up to 10 profiles.",
};

function Content() {
  const extensionApi = useMemo(getExtensionApi, []);
  const clerk = useClerk();
  const { user } = useUser();
  const [status, setStatus] = useState<CaptureStatus>(initialStatus);
  const [error, setError] = useState("");
  const [profileUrls, setProfileUrls] = useState<string[]>([]);
  const [capturedProfiles, setCapturedProfiles] = useState<CapturedProfile[]>([]);
  const [savedProfileUrls, setSavedProfileUrls] = useState<string[]>([]);
  const [capturingPage, setCapturingPage] = useState(false);
  const [pageCaptureMessage, setPageCaptureMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    extensionApi.storage.local
      .get(["captureStatus", "profileUrls", "capturedProfiles", "savedProfileUrls"])
      .then((result) => {
        if (result.captureStatus) {
          setStatus(result.captureStatus as CaptureStatus);
        }
        if (Array.isArray(result.profileUrls)) {
          setProfileUrls(result.profileUrls as string[]);
        }
        if (Array.isArray(result.capturedProfiles)) {
          setCapturedProfiles(result.capturedProfiles as CapturedProfile[]);
        }
        if (Array.isArray(result.savedProfileUrls)) {
          setSavedProfileUrls(result.savedProfileUrls as string[]);
        }
      })
      .catch((storageError: unknown) => {
        console.error("Could not load extension settings.", storageError);
        setError("Could not load saved settings. Try reopening the popup.");
      });

    const handleStorageChange = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string
    ) => {
      if (areaName !== "local") {
        return;
      }
      if (changes.captureStatus?.newValue) {
        setStatus(changes.captureStatus.newValue as CaptureStatus);
      }
      if (changes.capturedProfiles?.newValue) {
        setCapturedProfiles(changes.capturedProfiles.newValue as CapturedProfile[]);
      }
      if (changes.savedProfileUrls?.newValue) {
        setSavedProfileUrls(changes.savedProfileUrls.newValue as string[]);
      }
    };

    extensionApi.storage.onChanged.addListener(handleStorageChange);
    return () => extensionApi.storage.onChanged.removeListener(handleStorageChange);
  }, [extensionApi]);

  const signOut = async () => {
    setError("");
    try {
      await clerk.signOut();
    } catch (signOutError: unknown) {
      setError(
        signOutError instanceof Error ? signOutError.message : "Could not sign out."
      );
    }
  };

  const captureCurrentPage = async () => {
    setError("");
    setPageCaptureMessage("");
    setCapturingPage(true);
    try {
      const [activeTab] = await extensionApi.tabs.query({
        active: true,
        currentWindow: true,
      });
      if (!activeTab?.id || !activeTab.url) {
        throw new Error("Could not find the active LinkedIn profile tab.");
      }

      const pageUrl = new URL(activeTab.url);
      if (
        !/(^|\.)linkedin\.com$/i.test(pageUrl.hostname) ||
        !/^\/in\/[^/]+\/?$/i.test(pageUrl.pathname)
      ) {
        throw new Error("Open a LinkedIn profile page first.");
      }
      const profileUrl = `https://www.linkedin.com${pageUrl.pathname.replace(
        /\/?$/,
        "/"
      )}`;

      const capture = (await extensionApi.tabs.sendMessage(activeTab.id, {
        action: "CAPTURE_PROFILE",
      })) as {
        ok?: boolean;
        error?: string;
        profile?: Partial<CapturedProfile>;
      };
      if (!capture?.ok || !capture.profile?.first_name) {
        throw new Error(capture?.error || "Could not read the LinkedIn profile.");
      }

      const profile: CapturedProfile = {
        first_name: capture.profile.first_name,
        last_name: capture.profile.last_name || "",
        headline: capture.profile.headline || "",
        current_company: capture.profile.current_company || "",
        location: capture.profile.location || "",
        profile_url: profileUrl,
      };
      const stored = await extensionApi.storage.local.get("capturedProfiles");
      const existingProfiles = Array.isArray(stored.capturedProfiles)
        ? (stored.capturedProfiles as CapturedProfile[])
        : [];
      if (existingProfiles.some((item) => item.profile_url === profileUrl)) {
        setCapturedProfiles(existingProfiles);
        setPageCaptureMessage("This profile is already in your captured profiles.");
        return;
      }

      const updatedProfiles = [...existingProfiles, profile];
      await extensionApi.storage.local.set({ capturedProfiles: updatedProfiles });
      setCapturedProfiles(updatedProfiles);
      setPageCaptureMessage(
        `Captured ${profile.first_name} ${profile.last_name}. Use Save captured profiles to send it to the API.`
      );
    } catch (captureError: unknown) {
      const message =
        captureError instanceof Error
          ? captureError.message
          : "Could not capture the LinkedIn profile.";
      setError(message);
    } finally {
      setCapturingPage(false);
    }
  };

  const startCapture = async () => {
    setError("");
    setSaveMessage("");
    try {
      if (!user?.id) {
        throw new Error("Could not read your Clerk user ID. Sign in again.");
      }

      const [activeTab] = await extensionApi.tabs.query({
        active: true,
        currentWindow: true,
      });
      if (!activeTab?.id) {
        throw new Error("Could not find the active LinkedIn search tab.");
      }

      await extensionApi.storage.local.set({
        captureStatus: {
          state: "running",
          message: "Finding profile links...",
          completed: 0,
          total: 0,
        } satisfies CaptureStatus,
      });

      const searchResult = (await extensionApi.tabs.sendMessage(activeTab.id, {
        action: "GET_SEARCH_PROFILE_URLS",
      })) as { ok?: boolean; urls?: string[]; error?: string } | undefined;

      if (!searchResult?.ok || !Array.isArray(searchResult.urls)) {
        throw new Error(
          searchResult?.error || "Could not find profile links on this page."
        );
      }

      setProfileUrls(searchResult.urls);
      await extensionApi.storage.local.set({ profileUrls: searchResult.urls });

      await extensionApi.storage.local.set({
        captureStatus: {
          state: "running",
          message: "Starting profile capture...",
          completed: 0,
          total: Math.min(searchResult.urls.length, PROFILE_LIMIT),
        } satisfies CaptureStatus,
      });

      const response = await extensionApi.runtime.sendMessage({
        action: "START_PROFILE_CAPTURE",
        sourceTabId: activeTab.id,
        limit: PROFILE_LIMIT,
      });
      if (!response?.ok) {
        throw new Error(response?.error || "Could not start profile capture.");
      }
    } catch (startError: unknown) {
      const message =
        startError instanceof Error
          ? startError.message
          : "Could not start profile capture.";
      setError(message);
      await extensionApi.storage.local.set({
        captureStatus: { state: "failed", message } satisfies CaptureStatus,
      });
    }
  };

  const clearSavedProfiles = async (savedUrls: Set<string>) => {
    const stored = await extensionApi.storage.local.get("capturedProfiles");
    const storedProfiles = Array.isArray(stored.capturedProfiles)
      ? (stored.capturedProfiles as CapturedProfile[])
      : [];
    const remainingProfiles = storedProfiles.filter(
      (profile) => !savedUrls.has(profile.profile_url)
    );
    if (remainingProfiles.length !== storedProfiles.length) {
      await extensionApi.storage.local.set({
        capturedProfiles: remainingProfiles,
      });
    }
    setCapturedProfiles(remainingProfiles);
  };

  const clearProfileUrls = async () => {
    await extensionApi.storage.local.set({ profileUrls: [] });
    setProfileUrls([]);
  };

  const saveCaptures = async () => {
    const userId = user?.id;
    if (!userId) {
      setError("Could not read your Clerk user ID. Sign in again.");
      return;
    }

    setError("");
    setSaveMessage("");
    setSaving(true);
    try {
      const alreadySaved = new Set(savedProfileUrls);
      const pendingProfiles = capturedProfiles.filter(
        (profile) => !alreadySaved.has(profile.profile_url)
      );

      if (pendingProfiles.length === 0) {
        await clearSavedProfiles(alreadySaved);
        await clearProfileUrls();
        setSaveMessage("All captured profiles have already been saved.");
        return;
      }

      for (const profile of pendingProfiles) {
        const response = await fetch(
          `${API_BASE_URL}/api/profiles/${encodeURIComponent(userId)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              user_id: userId,
              first_name: profile.first_name,
              last_name: profile.last_name,
              headline: profile.headline || "",
              current_company: profile.current_company || "",
              location: profile.location || "",
              profile_url: profile.profile_url,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(
            `API request failed with status ${response.status} for ${profile.profile_url}.`
          );
        }

        alreadySaved.add(profile.profile_url);
        const updatedSavedUrls = Array.from(alreadySaved);
        await extensionApi.storage.local.set({
          savedProfileUrls: updatedSavedUrls,
        });
        setSavedProfileUrls(updatedSavedUrls);
        await clearSavedProfiles(alreadySaved);
      }

      await clearProfileUrls();
      setSaveMessage(`Saved ${pendingProfiles.length} profile(s) to the API.`);
    } catch (saveError: unknown) {
      const message =
        saveError instanceof Error ? saveError.message : "Could not save profiles.";
      setError(message);
      setSaveMessage("");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="capture-panel">
      <p className="signed-in">
        Signed in{user?.primaryEmailAddress?.emailAddress
          ? ` as ${user.primaryEmailAddress.emailAddress}`
          : ""}
      </p>
      <button
        type="button"
        className="secondary-button"
        onClick={signOut}
      >
        Sign out
      </button>

      <p className="help-text">
        Start captures up to {PROFILE_LIMIT} visible profile links from the
        active LinkedIn people-search results page. Profiles are opened one at
        a time.
      </p>
      <button
        type="button"
        className="primary-button"
        onClick={captureCurrentPage}
        disabled={capturingPage || status.state === "running"}
      >
        {capturingPage ? "Capturing page..." : "Capture this page"}
      </button>
      {pageCaptureMessage && (
        <p className="status status-completed" role="status" aria-live="polite">
          {pageCaptureMessage}
        </p>
      )}
      <button
        type="button"
        className="primary-button"
        onClick={startCapture}
        disabled={status.state === "running"}
      >
        {status.state === "running" ? "Capture in progress..." : "Start"}
      </button>

      <p className={`status status-${status.state}`} role="status" aria-live="polite">
        {status.message}
        {status.state === "running" && status.total
          ? ` (${status.completed || 0}/${status.total})`
          : ""}
      </p>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {profileUrls.length > 0 && (
        <div className="profile-links">
          <p>
            Found {profileUrls.length} profile link
            {profileUrls.length === 1 ? "" : "s"}:
          </p>
          <ul>
            {profileUrls.map((profileUrl) => (
              <li key={profileUrl}>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profileUrl}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        className="primary-button"
        onClick={saveCaptures}
        disabled={
          saving ||
          status.state === "running" ||
          capturedProfiles.length === 0
        }
      >
        {saving
          ? "Saving profiles..."
          : `Save ${capturedProfiles.length} captured profile(s)`}
      </button>
      {saveMessage && (
        <p className="status status-completed" role="status">
          {saveMessage}
        </p>
      )}
      <p className="privacy-note">
        Captured profile details and links are kept in extension storage until
        saved to your local API.
      </p>
    </section>
  );
}

export default Content;
