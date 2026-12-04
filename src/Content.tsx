import { useClerk, useUser } from "@clerk/chrome-extension";
import { useEffect, useMemo, useRef, useState } from "react";

declare const browser: typeof chrome | undefined;

const PROFILE_LIMIT = 10;
const JOB_LIMIT = 10;
const JOB_PAGE_LOAD_TIMEOUT_MS = 45000;
const JOB_MESSAGE_RETRY_COUNT = 8;
const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://linkshunter.vercel.app"
    : "http://localhost:3000";

function getExtensionApi(): typeof chrome {
  return typeof browser === "undefined" ? chrome : (browser as typeof chrome);
}

function isProfileOrJobDetailsPage(pageUrl: string) {
  try {
    const url = new URL(pageUrl);
    return (
      /(^|\.)linkedin\.com$/i.test(url.hostname) &&
      (/^\/in\/[^/]+\/?$/i.test(url.pathname) ||
        /^\/jobs\/view\/\d+\/?$/i.test(url.pathname))
    );
  } catch {
    return false;
  }
}

function isJobsSearchResultsPage(pageUrl: string) {
  try {
    const url = new URL(pageUrl);
    return (
      /(^|\.)linkedin\.com$/i.test(url.hostname) &&
      /^\/jobs\/search-results\/?$/i.test(url.pathname)
    );
  } catch {
    return false;
  }
}

function normalizeLinkedInJobUrl(value: string) {
  const url = new URL(value);
  const jobMatch = url.pathname.match(/^\/jobs\/view\/(\d+)\/?$/i);
  if (!/(^|\.)linkedin\.com$/i.test(url.hostname) || !jobMatch) {
    throw new Error("The results page included an unsupported LinkedIn job URL.");
  }
  return `https://www.linkedin.com/jobs/view/${jobMatch[1]}/`;
}

function delay(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function waitForTabToLoad(api: typeof chrome, tabId: number) {
  let onUpdated:
    | ((
        updatedTabId: number,
        changeInfo: chrome.tabs.TabChangeInfo
      ) => void)
    | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const loaded = new Promise<void>((resolve, reject) => {
    onUpdated = (updatedTabId, changeInfo) => {
      if (updatedTabId === tabId && changeInfo.status === "complete") {
        resolve();
      }
    };
    api.tabs.onUpdated.addListener(onUpdated);
    timer = setTimeout(
      () => reject(new Error("Timed out while opening the LinkedIn job.")),
      JOB_PAGE_LOAD_TIMEOUT_MS
    );
  });

  try {
    const tab = await api.tabs.get(tabId);
    if (tab.status !== "complete") {
      await loaded;
    }
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
    if (onUpdated) {
      api.tabs.onUpdated.removeListener(onUpdated);
    }
  }
}

async function captureJobDetails(api: typeof chrome, tabId: number) {
  let lastError: unknown;
  for (let attempt = 0; attempt < JOB_MESSAGE_RETRY_COUNT; attempt += 1) {
    try {
      const result = (await api.tabs.sendMessage(tabId, {
        action: "CAPTURE_JOB_DETAILS",
      })) as { ok?: boolean; job?: CapturedJob; error?: string } | undefined;
      if (result?.ok && result.job) {
        return result.job;
      }
      lastError = new Error(result?.error || "Could not read LinkedIn job details.");
    } catch (error) {
      lastError = error;
    }
    if (attempt < JOB_MESSAGE_RETRY_COUNT - 1) {
      await delay(500);
    }
  }
  throw new Error(
    lastError instanceof Error
      ? lastError.message
      : "Could not communicate with the LinkedIn job page."
  );
}

type CaptureStatus = {
  state: "idle" | "running" | "completed" | "failed";
  message: string;
  completed?: number;
  total?: number;
  captureType?: "profiles" | "jobs";
};

type CapturedProfile = {
  first_name: string;
  last_name: string;
  headline: string;
  current_company: string;
  location: string;
  profile_url: string;
};

type CapturedJob = {
  job_title: string;
  company_name: string;
  job_url: string;
  location?: string;
  employment_type?: string;
};

const initialStatus: CaptureStatus = {
  state: "idle",
  message: "Ready to capture profiles or a selected job.",
};

function Content() {
  const extensionApi = useMemo(getExtensionApi, []);
  const clerk = useClerk();
  const { user } = useUser();
  const [status, setStatus] = useState<CaptureStatus>(initialStatus);
  const [error, setError] = useState("");
  const [savedProfileUrls, setSavedProfileUrls] = useState<string[]>([]);
  const [savedJobUrls, setSavedJobUrls] = useState<string[]>([]);
  const [capturingPage, setCapturingPage] = useState(false);
  const [pageCaptureMessage, setPageCaptureMessage] = useState("");
  const [activeTabUrl, setActiveTabUrl] = useState<string | null>(null);
  const shortcutCaptureStarted = useRef(false);

  useEffect(() => {
    extensionApi.tabs
      .query({ active: true, currentWindow: true })
      .then(([activeTab]) => setActiveTabUrl(activeTab?.url || ""))
      .catch((tabError: unknown) => {
        console.error("Could not identify the active page.", tabError);
        setActiveTabUrl("");
        setError("Could not identify the active page.");
      });
  }, [extensionApi]);

  useEffect(() => {
    extensionApi.storage.local
      .get(["captureStatus", "savedProfileUrls", "savedJobUrls"])
      .then((result) => {
        if (result.captureStatus) {
          setStatus(result.captureStatus as CaptureStatus);
        }
        if (Array.isArray(result.savedProfileUrls)) {
          setSavedProfileUrls(result.savedProfileUrls as string[]);
        }
        if (Array.isArray(result.savedJobUrls)) {
          setSavedJobUrls(result.savedJobUrls as string[]);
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
      if (changes.savedProfileUrls?.newValue) {
        setSavedProfileUrls(changes.savedProfileUrls.newValue as string[]);
      }
      if (changes.savedJobUrls?.newValue) {
        setSavedJobUrls(changes.savedJobUrls.newValue as string[]);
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

  const updateCaptureStatus = async (
    state: CaptureStatus["state"],
    message: string,
    completed = 0,
    total = 0
  ) => {
    const nextStatus: CaptureStatus = { state, message, completed, total };
    setStatus(nextStatus);
    await extensionApi.storage.local.set({ captureStatus: nextStatus });
  };

  const saveProfile = async (
    profile: CapturedProfile,
    userId: string,
    profilesAfterSave: CapturedProfile[]
  ) => {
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

    const storedSavedUrls = await extensionApi.storage.local.get("savedProfileUrls");
    const existingSavedUrls = Array.isArray(storedSavedUrls.savedProfileUrls)
      ? (storedSavedUrls.savedProfileUrls as string[])
      : savedProfileUrls;
    const updatedSavedUrls = Array.from(
      new Set([...existingSavedUrls, profile.profile_url])
    );
    const remainingProfiles = profilesAfterSave.filter(
      (item) => item.profile_url !== profile.profile_url
    );
    await extensionApi.storage.local.set({
      capturedProfiles: remainingProfiles,
      savedProfileUrls: updatedSavedUrls,
    });
    setSavedProfileUrls(updatedSavedUrls);
  };

  const saveJob = async (
    job: CapturedJob,
    userId: string,
    jobsAfterSave: CapturedJob[]
  ) => {
    const response = await fetch(
      `${API_BASE_URL}/api/jobs`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          title: job.job_title,
          company_name: job.company_name || "",
          post_url: job.job_url,
          location: job.location || "",
          employment_type: job.employment_type || "",
        }),
      }
    );
    if (!response.ok) {
      throw new Error(
        `API request failed with status ${response.status} for job "${job.job_title}".`
      );
    }

    const stored = await extensionApi.storage.local.get("savedJobUrls");
    const existingSavedUrls = Array.isArray(stored.savedJobUrls)
      ? (stored.savedJobUrls as string[])
      : savedJobUrls;
    const updatedSavedUrls = Array.from(
      new Set([...existingSavedUrls, job.job_url])
    );
    const remainingJobs = jobsAfterSave.filter(
      (item) => item.job_url !== job.job_url
    );
    await extensionApi.storage.local.set({
      capturedJobs: remainingJobs,
      savedJobUrls: updatedSavedUrls,
    });
    setSavedJobUrls(updatedSavedUrls);
  };

  const saveCapturedJob = async (job: CapturedJob, userId: string) => {
    const stored = await extensionApi.storage.local.get([
      "capturedJobs",
      "savedJobUrls",
    ]);
    const pendingJobs = Array.isArray(stored.capturedJobs)
      ? (stored.capturedJobs as CapturedJob[])
      : [];
    const savedUrls = new Set(
      Array.isArray(stored.savedJobUrls)
        ? (stored.savedJobUrls as string[])
        : savedJobUrls
    );
    if (savedUrls.has(job.job_url)) {
      return false;
    }

    const existingJob = pendingJobs.find(
      (pendingJob) => pendingJob.job_url === job.job_url
    );
    const jobToSave = existingJob ? { ...existingJob, ...job } : job;
    const jobsToSave = existingJob
      ? pendingJobs.map((pendingJob) =>
          pendingJob.job_url === job.job_url ? jobToSave : pendingJob
        )
      : [...pendingJobs, jobToSave];
    await extensionApi.storage.local.set({ capturedJobs: jobsToSave });
    await saveJob(jobToSave, userId, jobsToSave);
    await updateCaptureBadge();
    return true;
  };

  const captureJobsFromPage = async (
    tabId: number,
    userId: string,
    isJobViewPage = false
  ) => {
    let jobTabId: number | undefined;

    if (!isJobViewPage) {
      const result = (await extensionApi.tabs.sendMessage(tabId, {
        action: "GET_SELECTED_JOB_RESULT",
      })) as { ok?: boolean; job?: CapturedJob; error?: string } | undefined;

      if (!result?.ok || !result.job) {
        throw new Error(result?.error || "Could not read LinkedIn job results.");
      }

      await updateCaptureStatus(
        "running",
        "Opening the selected LinkedIn job...",
        0,
        1
      );
      try {
        const jobTab = await extensionApi.tabs.create({
          url: result.job.job_url,
          active: false,
        });
        if (typeof jobTab.id !== "number") {
          throw new Error("Could not open the selected LinkedIn job.");
        }
        jobTabId = jobTab.id;
        await waitForTabToLoad(extensionApi, jobTabId);
      } catch (error) {
        if (jobTabId !== undefined) {
          try {
            await extensionApi.tabs.remove(jobTabId);
          } catch (cleanupError: unknown) {
            console.error("Could not close the temporary LinkedIn job tab.", cleanupError);
          }
        }
        throw error;
      }
    }

    try {
      await updateCaptureStatus(
        "running",
        "Capturing and saving the LinkedIn job...",
        0,
        1
      );
      const captureTabId = isJobViewPage ? tabId : jobTabId;
      if (captureTabId === undefined) {
        throw new Error("Could not open the selected LinkedIn job.");
      }
      const job = await captureJobDetails(extensionApi, captureTabId);
      const saved = await saveCapturedJob(job, userId);
      if (!saved) {
        setPageCaptureMessage("This job has already been saved.");
        await updateCaptureStatus(
          "completed",
          "The LinkedIn job has already been saved.",
          1,
          1
        );
        return;
      }

      setPageCaptureMessage(`Saved job: ${job.job_title}.`);
      await updateCaptureStatus("completed", "Captured and saved the LinkedIn job.", 1, 1);
    } finally {
      if (jobTabId !== undefined) {
        try {
          await extensionApi.tabs.remove(jobTabId);
        } catch (cleanupError: unknown) {
          console.error("Could not close the temporary LinkedIn job tab.", cleanupError);
        }
      }
    }
  };

  const captureMultipleJobsFromSearchResults = async (
    tabId: number,
    userId: string
  ) => {
    const searchResult = (await extensionApi.tabs.sendMessage(tabId, {
      action: "GET_SEARCH_JOB_URLS",
    })) as { ok?: boolean; urls?: string[]; error?: string } | undefined;
    if (!searchResult?.ok || !Array.isArray(searchResult.urls)) {
      throw new Error(
        searchResult?.error || "Could not find LinkedIn job results."
      );
    }

    const jobUrls = Array.from(
      new Set(searchResult.urls.map(normalizeLinkedInJobUrl))
    ).slice(0, JOB_LIMIT);
    if (jobUrls.length === 0) {
      throw new Error("No visible job links were found in the search results.");
    }

    await updateCaptureStatus(
      "running",
      `Capturing ${jobUrls.length} LinkedIn jobs...`,
      0,
      jobUrls.length
    );

    let completed = 0;
    let saved = 0;
    let alreadySaved = 0;
    for (const jobUrl of jobUrls) {
      let jobTabId: number | undefined;
      try {
        const jobTab = await extensionApi.tabs.create({
          url: jobUrl,
          active: false,
        });
        if (typeof jobTab.id !== "number") {
          throw new Error("Could not open a LinkedIn job tab.");
        }
        jobTabId = jobTab.id;
        await waitForTabToLoad(extensionApi, jobTabId);
        const job = await captureJobDetails(extensionApi, jobTabId);
        if (await saveCapturedJob(job, userId)) {
          saved += 1;
        } else {
          alreadySaved += 1;
        }
      } finally {
        if (jobTabId !== undefined) {
          try {
            await extensionApi.tabs.remove(jobTabId);
          } catch (cleanupError: unknown) {
            console.error("Could not close the temporary LinkedIn job tab.", cleanupError);
          }
        }
      }

      completed += 1;
      await updateCaptureStatus(
        "running",
        `Captured ${completed} of ${jobUrls.length} jobs...`,
        completed,
        jobUrls.length
      );
    }

    const summary =
      saved === 0
        ? `All ${alreadySaved} LinkedIn jobs were already saved.`
        : `Captured and saved ${saved} job${saved === 1 ? "" : "s"}${
            alreadySaved > 0 ? `; skipped ${alreadySaved} already saved` : ""
          }.`;
    await updateCaptureStatus("completed", summary, completed, jobUrls.length);
  };

  const captureCurrentPage = async () => {
    setError("");
    setPageCaptureMessage("");
    setCapturingPage(true);
    let captureKind: "profile" | "jobs" = "profile";
    try {
      if (!user?.id) {
        throw new Error("Could not read your Clerk user ID. Sign in again.");
      }

      const [activeTab] = await extensionApi.tabs.query({
        active: true,
        currentWindow: true,
      });
      if (!activeTab?.id || !activeTab.url) {
        throw new Error("Could not find the active LinkedIn tab.");
      }

      const pageUrl = new URL(activeTab.url);
      if (!/(^|\.)linkedin\.com$/i.test(pageUrl.hostname)) {
        throw new Error(
          "Open a LinkedIn profile, jobs search-results page, or job view page first."
        );
      }

      if (/^\/jobs\/search-results\/?$/i.test(pageUrl.pathname)) {
        captureKind = "jobs";
        await captureJobsFromPage(activeTab.id, user.id);
        return;
      }

      if (/^\/jobs\/view\/\d+\/?$/i.test(pageUrl.pathname)) {
        captureKind = "jobs";
        await captureJobsFromPage(activeTab.id, user.id, true);
        return;
      }

      if (!/^\/in\/[^/]+\/?$/i.test(pageUrl.pathname)) {
        throw new Error(
          "Open a LinkedIn profile, jobs search-results page, or job view page first."
        );
      }
      const profileUrl = `https://www.linkedin.com${pageUrl.pathname.replace(
        /\/?$/,
        "/"
      )}`;
      await updateCaptureStatus("running", "Capturing LinkedIn profile...");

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
      const stored = await extensionApi.storage.local.get([
        "capturedProfiles",
        "savedProfileUrls",
      ]);
      const existingProfiles = Array.isArray(stored.capturedProfiles)
        ? (stored.capturedProfiles as CapturedProfile[])
        : [];
      const storedSavedUrls = Array.isArray(stored.savedProfileUrls)
        ? (stored.savedProfileUrls as string[])
        : savedProfileUrls;
      if (storedSavedUrls.includes(profileUrl)) {
        setSavedProfileUrls(storedSavedUrls);
        setPageCaptureMessage("This profile has already been saved.");
        await updateCaptureStatus("completed", "This profile has already been saved.", 1, 1);
        return;
      }
      const existingProfile = existingProfiles.find(
        (item) => item.profile_url === profileUrl
      );
      if (existingProfile) {
        await saveProfile(existingProfile, user.id, existingProfiles);
        await updateCaptureBadge();
        setPageCaptureMessage("Saved the captured profile.");
        await updateCaptureStatus("completed", "Captured and saved 1 profile.", 1, 1);
        return;
      }

      const updatedProfiles = [...existingProfiles, profile];
      await extensionApi.storage.local.set({ capturedProfiles: updatedProfiles });
      try {
        await saveProfile(profile, user.id, updatedProfiles);
        await updateCaptureBadge();
        setPageCaptureMessage(
          `Captured and saved ${profile.first_name} ${profile.last_name}.`
        );
        await updateCaptureStatus("completed", "Captured and saved 1 profile.", 1, 1);
      } catch (saveError: unknown) {
        setPageCaptureMessage(
          "Captured the profile, but could not save it. Capture this page again to retry."
        );
        throw saveError;
      }
    } catch (captureError: unknown) {
      const message =
        captureError instanceof Error
          ? captureError.message
          : captureKind === "jobs"
            ? "Could not capture LinkedIn job results."
            : "Could not capture the LinkedIn profile.";
      setError(message);
      setStatus({ state: "failed", message });
      await extensionApi.storage.local.set({
        captureStatus: { state: "failed", message } satisfies CaptureStatus,
      });
    } finally {
      setCapturingPage(false);
    }
  };

  const updateCaptureBadge = async () => {
    try {
      const response = (await extensionApi.runtime.sendMessage({
        action: "CAPTURE_SAVED",
      })) as { ok?: boolean; error?: string } | undefined;
      if (!response?.ok) {
        throw new Error(response?.error || "Could not update the capture count badge.");
      }
    } catch (badgeError: unknown) {
      console.error("Could not update the capture count badge.", badgeError);
    }
  };

  const startCapture = async () => {
    setError("");
    let captureKind: "profiles" | "jobs" = "profiles";
    try {
      if (!user?.id) {
        throw new Error("Could not read your Clerk user ID. Sign in again.");
      }

      const [activeTab] = await extensionApi.tabs.query({
        active: true,
        currentWindow: true,
      });
      if (!activeTab?.id || !activeTab.url) {
        throw new Error("Could not find the active LinkedIn search tab.");
      }

      if (isJobsSearchResultsPage(activeTab.url)) {
        captureKind = "jobs";
        await updateCaptureStatus("running", "Finding LinkedIn job links...");
        await captureMultipleJobsFromSearchResults(activeTab.id, user.id);
        return;
      }

      await extensionApi.storage.local.set({
        captureStatus: {
          state: "running",
          message: "Finding profile links...",
          completed: 0,
          total: 0,
          captureType: "profiles",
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

      await extensionApi.storage.local.set({
        captureStatus: {
          state: "running",
          message: "Starting profile capture...",
          completed: 0,
          total: Math.min(searchResult.urls.length, PROFILE_LIMIT),
          captureType: "profiles",
        } satisfies CaptureStatus,
      });

      const response = await extensionApi.runtime.sendMessage({
        action: "START_PROFILE_CAPTURE",
        sourceTabId: activeTab.id,
        limit: PROFILE_LIMIT,
        userId: user.id,
        apiBaseUrl: API_BASE_URL,
      });
      if (!response?.ok) {
        throw new Error(response?.error || "Could not start profile capture.");
      }
    } catch (startError: unknown) {
      const message =
        startError instanceof Error
          ? startError.message
          : captureKind === "jobs"
            ? "Could not capture LinkedIn jobs."
            : "Could not start profile capture.";
      setError(message);
      await extensionApi.storage.local.set({
        captureStatus: { state: "failed", message } satisfies CaptureStatus,
      });
    }
  };

  const stopProfileCapture = async () => {
    setError("");
    try {
      const response = (await extensionApi.runtime.sendMessage({
        action: "CANCEL_PROFILE_CAPTURE",
      })) as { ok?: boolean; error?: string } | undefined;
      if (!response?.ok) {
        throw new Error(response?.error || "Could not stop profile capture.");
      }
    } catch (stopError: unknown) {
      const message =
        stopError instanceof Error
          ? stopError.message
          : "Could not stop profile capture.";
      setError(message);
    }
  };

  const capturePageRef = useRef(captureCurrentPage);
  capturePageRef.current = captureCurrentPage;

  const showMultipleProfileCapture =
    activeTabUrl !== null && !isProfileOrJobDetailsPage(activeTabUrl);
  const isJobSearchResultsPage =
    activeTabUrl !== null && isJobsSearchResultsPage(activeTabUrl);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    const consumeShortcutCapture = async () => {
      if (shortcutCaptureStarted.current) {
        return;
      }
      shortcutCaptureStarted.current = true;
      await extensionApi.storage.local.set({ capturePageShortcutPending: false });
      await capturePageRef.current();
    };
    const reportShortcutError = (shortcutError: unknown) => {
      console.error("Could not start capture from the keyboard shortcut.", shortcutError);
      setError("Could not start capture from the keyboard shortcut.");
    };
    const handleStorageChange = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string
    ) => {
      if (
        areaName === "local" &&
        changes.capturePageShortcutPending?.newValue === true
      ) {
        consumeShortcutCapture().catch(reportShortcutError);
      }
    };

    extensionApi.storage.onChanged.addListener(handleStorageChange);
    extensionApi.storage.local
      .get("capturePageShortcutPending")
      .then((stored) => {
        if (stored.capturePageShortcutPending === true) {
          return consumeShortcutCapture();
        }
        return undefined;
      })
      .catch(reportShortcutError);

    return () => extensionApi.storage.onChanged.removeListener(handleStorageChange);
  }, [extensionApi, user?.id]);

  return (
    <section className="capture-panel">
      <button
        type="button"
        className="sign-out-icon-button"
        onClick={signOut}
        aria-label="Sign out"
        title={
          user?.primaryEmailAddress?.emailAddress
            ? `Signed in as ${user.primaryEmailAddress.emailAddress}. Click to sign out.`
            : "Sign out"
        }
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 17l5-5-5-5" />
          <path d="M15 12H3" />
          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
        </svg>
      </button>

      <p className="help-text">
        Use 'Capture this page' on a LinkedIn profile page or job view page. 
        Use 'Start Multiple' on a job results page or profiles results page.
        {showMultipleProfileCapture && isJobSearchResultsPage &&
          ` Multiple Jobs Capture processes up to ${JOB_LIMIT} jobs.`}
        {showMultipleProfileCapture && !isJobSearchResultsPage &&
          ` Start Multiple Profile Capture processes up to ${PROFILE_LIMIT} profiles.`}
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
      {showMultipleProfileCapture && (
        <button
          type="button"
          className="primary-button"
          onClick={startCapture}
          disabled={status.state === "running"}
        >
          {status.state === "running"
            ? isJobSearchResultsPage
              ? "Job capture in progress..."
              : "Profile capture in progress..."
            : isJobSearchResultsPage
              ? "Multiple Jobs Capture"
              : "Start Multiple Profile Capture"}
        </button>
      )}
      {status.state === "running" && status.captureType === "profiles" && (
        <button
          type="button"
          className="secondary-button"
          onClick={stopProfileCapture}
        >
          Stop capture and reset
        </button>
      )}

      <p className={`status status-${status.state}`} role="status" aria-live="polite">
        {status.message}
        {status.state === "running" && status.total
          ? ` (${status.completed || 0}/${status.total})`
          : ""}
      </p>
      {error && error !== status.message && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <a
        className="website-link"
        href="https://linkshunter.vercel.app"
        target="_blank"
        rel="noreferrer"
      >
        View or export your saved data on Links Hunter
      </a>
      <span
        className="privacy-info"
        role="img"
        tabIndex={0}
        aria-label="Privacy information: Captured profile and job details are saved to your account automatically and can be deleted at any time. If a save fails, the details remain in extension storage so you can retry by capturing the page again."
        title="Captured profile and job details are saved to your account automatically and can be deleted at any time. If a save fails, the details remain in extension storage so you can retry by capturing the page again."
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <circle cx="10" cy="10" r="8" />
          <path d="M10 9v5M10 6h.01" strokeLinecap="round" />
        </svg>
      </span>
    </section>
  );
}

export default Content;
