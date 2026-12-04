/* eslint-disable no-undef */

const extensionApi = typeof browser === "undefined" ? chrome : browser;
const PROFILE_LIMIT = 10;
const PAGE_LOAD_TIMEOUT_MS = 45000;
const MESSAGE_RETRY_COUNT = 8;
let completed = 0;
let total = 0;
let capturedProfiles = [];

function setStatus(state, message, done, count) {
  const statusElement = document.getElementById("status");
  if (statusElement) {
    statusElement.dataset.state = state;
    statusElement.textContent = message;
  }
  return extensionApi.storage.local.set({
    captureStatus: {
      state,
      message,
      completed: done,
      total: count,
    },
  });
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function normalizeProfileUrl(value) {
  const url = new URL(value);
  if (
    !/(^|\.)linkedin\.com$/i.test(url.hostname) ||
    !/^\/in\/[^/]+\/?$/i.test(url.pathname)
  ) {
    throw new Error("The results page included an unsupported profile URL.");
  }
  return `https://www.linkedin.com${url.pathname.replace(/\/?$/, "/")}`;
}

async function waitForTabToLoad(tabId) {
  let onUpdated;
  let timer;
  const loaded = new Promise((resolve, reject) => {
    onUpdated = (updatedTabId, changeInfo) => {
      if (updatedTabId === tabId && changeInfo.status === "complete") {
        resolve();
      }
    };
    extensionApi.tabs.onUpdated.addListener(onUpdated);
    timer = setTimeout(
      () => reject(new Error("Timed out while opening a LinkedIn profile.")),
      PAGE_LOAD_TIMEOUT_MS
    );
  });

  try {
    const tab = await extensionApi.tabs.get(tabId);
    if (tab.status === "complete") {
      return;
    }
    await loaded;
  } finally {
    clearTimeout(timer);
    extensionApi.tabs.onUpdated.removeListener(onUpdated);
  }
}

async function sendTabMessageWithRetry(tabId, message) {
  let lastError;
  for (let attempt = 0; attempt < MESSAGE_RETRY_COUNT; attempt += 1) {
    try {
      return await extensionApi.tabs.sendMessage(tabId, message);
    } catch (error) {
      lastError = error;
      await delay(750);
    }
  }
  throw new Error(
    lastError instanceof Error
      ? `Could not communicate with the LinkedIn page: ${lastError.message}`
      : "Could not communicate with the LinkedIn page."
  );
}

async function saveProfile(profile, userId, apiBaseUrl) {
  const response = await fetch(
    `${apiBaseUrl}/api/profiles/${encodeURIComponent(userId)}`,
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

  const stored = await extensionApi.storage.local.get([
    "capturedProfiles",
    "savedProfileUrls",
  ]);
  const storedProfiles = Array.isArray(stored.capturedProfiles)
    ? stored.capturedProfiles
    : [];
  const savedUrls = new Set(
    Array.isArray(stored.savedProfileUrls) ? stored.savedProfileUrls : []
  );
  savedUrls.add(profile.profile_url);
  await extensionApi.storage.local.set({
    capturedProfiles: storedProfiles.filter(
      (storedProfile) => storedProfile.profile_url !== profile.profile_url
    ),
    savedProfileUrls: Array.from(savedUrls),
  });
}

async function updateCaptureBadge() {
  try {
    const response = await extensionApi.runtime.sendMessage({
      action: "CAPTURE_SAVED",
    });
    if (!response?.ok) {
      throw new Error(response?.error || "Could not update the capture count badge.");
    }
  } catch (error) {
    console.error("Could not update the capture count badge.", error);
  }
}

async function runCapture(config) {
  let profileTabId;
  const { sourceTabId, userId, apiBaseUrl } = config;

  try {
    completed = 0;
    total = 0;
    if (!userId || !apiBaseUrl) {
      throw new Error("Could not read your sign-in details. Sign in again.");
    }

    const stored = await extensionApi.storage.local.get([
      "capturedProfiles",
      "savedProfileUrls",
    ]);
    const savedUrls = new Set(
      Array.isArray(stored.savedProfileUrls) ? stored.savedProfileUrls : []
    );
    capturedProfiles = Array.isArray(stored.capturedProfiles)
      ? stored.capturedProfiles.filter(
          (profile) => !savedUrls.has(profile.profile_url)
        )
      : [];
    for (const profile of capturedProfiles) {
      await saveProfile(profile, userId, apiBaseUrl);
      await updateCaptureBadge();
    }
    capturedProfiles = [];

    const sourceTab = await extensionApi.tabs.get(sourceTabId);
    const sourceHost = sourceTab.url ? new URL(sourceTab.url).hostname : "";
    if (!/(^|\.)linkedin\.com$/i.test(sourceHost)) {
      throw new Error("Open a LinkedIn people-search results page first.");
    }

    const result = await sendTabMessageWithRetry(sourceTabId, {
      action: "GET_SEARCH_PROFILE_URLS",
    });
    if (!result?.ok) {
      throw new Error(result?.error || "Could not read LinkedIn search results.");
    }
    const requestedLimit = Number(config.limit);
    const safeLimit = Number.isFinite(requestedLimit)
      ? Math.min(PROFILE_LIMIT, Math.max(1, Math.floor(requestedLimit)))
      : PROFILE_LIMIT;
    const urls = Array.from(new Set(result.urls.map(normalizeProfileUrl))).slice(
      0,
      safeLimit
    );
    if (urls.length === 0) {
      throw new Error("No visible profile links were found in the search results.");
    }

    total = urls.length;
    await setStatus("running", "Capturing LinkedIn profiles...", completed, total);

    for (const profileUrl of urls) {
      const tab = await extensionApi.tabs.create({
        url: profileUrl,
        active: true,
      });
      if (typeof tab.id !== "number") {
        throw new Error("Could not open a LinkedIn profile tab.");
      }
      profileTabId = tab.id;

      try {
        await waitForTabToLoad(profileTabId);
        const capture = await sendTabMessageWithRetry(profileTabId, {
          action: "CAPTURE_PROFILE",
        });
        if (!capture?.ok || !capture.profile?.first_name) {
          throw new Error(capture?.error || "Could not read a profile name.");
        }

        const profile = {
          first_name: capture.profile.first_name,
          last_name: capture.profile.last_name || "",
          headline: capture.profile.headline || "",
          current_company: capture.profile.current_company || "",
          location: capture.profile.location || "",
          profile_url: profileUrl,
        };
        capturedProfiles = [...capturedProfiles, profile];
        await extensionApi.storage.local.set({ capturedProfiles });
        await saveProfile(profile, userId, apiBaseUrl);
        await updateCaptureBadge();
        capturedProfiles = capturedProfiles.filter(
          (capturedProfile) => capturedProfile.profile_url !== profile.profile_url
        );
        console.log("LinkedIn profile captured:", {
          profileUrl,
          first_name: profile.first_name,
          last_name: profile.last_name,
          headline: profile.headline,
          current_company: profile.current_company,
          location: profile.location,
        });
        completed += 1;
        await setStatus(
          "running",
          `Captured ${completed} of ${total} profiles...`,
          completed,
          total
        );
      } finally {
        try {
          await extensionApi.tabs.remove(profileTabId);
        } catch (cleanupError) {
          console.error("Could not close the temporary profile tab.", cleanupError);
        }
        profileTabId = undefined;
      }
    }

    await setStatus(
      "completed",
      `Captured and saved ${completed} profile${completed === 1 ? "" : "s"}.`,
      completed,
      total
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Profile capture failed.";
    console.error("Profile capture failed.", error);
    await setStatus("failed", message, completed, total);
  } finally {
    if (profileTabId !== undefined) {
      try {
        await extensionApi.tabs.remove(profileTabId);
      } catch (cleanupError) {
        console.error("Could not close the temporary profile tab.", cleanupError);
      }
    }
    try {
      await extensionApi.tabs.update(sourceTabId, { active: true });
    } catch (restoreError) {
      console.error("Could not return to the LinkedIn search results tab.", restoreError);
    }
  }
}

async function startCapturePage() {
  const captureId = new URL(window.location.href).searchParams.get("captureId");
  if (!captureId) {
    await setStatus("failed", "Capture session ID is missing.", 0, 0);
    return;
  }
  try {
    const response = await extensionApi.runtime.sendMessage({
      action: "CAPTURE_READY",
      captureId,
    });
    if (!response?.ok || !response.config) {
      throw new Error(response?.error || "Could not start profile capture.");
    }
    await runCapture(response.config);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not start profile capture.";
    console.error("Could not initialize profile capture.", error);
    await setStatus("failed", message, 0, 0);
  }
}

window.addEventListener("load", startCapturePage);
