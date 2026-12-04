/* eslint-disable no-undef */

const extensionApi = typeof browser === "undefined" ? chrome : browser;
const pendingCaptures = new Map();
let captureBadgeQueue = Promise.resolve();

async function setCaptureBadge(count) {
  const actionApi = extensionApi.action || extensionApi.browserAction;
  if (!actionApi || typeof actionApi.setBadgeText !== "function") {
    throw new Error("The extension action badge API is unavailable.");
  }
  await actionApi.setBadgeText({
    text: count === 0 ? "" : count > 999 ? "999+" : String(count),
  });
}

function enqueueCaptureBadgeUpdate(update) {
  const result = captureBadgeQueue.then(update);
  captureBadgeQueue = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}

function restoreCaptureBadge() {
  return enqueueCaptureBadgeUpdate(async () => {
    const stored = await extensionApi.storage.local.get("captureCount");
    const count =
      Number.isSafeInteger(stored.captureCount) && stored.captureCount >= 0
        ? stored.captureCount
        : 0;
    await setCaptureBadge(count);
  });
}

function incrementCaptureCount() {
  return enqueueCaptureBadgeUpdate(async () => {
    const stored = await extensionApi.storage.local.get("captureCount");
    const previousCount =
      Number.isSafeInteger(stored.captureCount) && stored.captureCount >= 0
        ? stored.captureCount
        : 0;
    const count = previousCount + 1;
    await extensionApi.storage.local.set({ captureCount: count });
    await setCaptureBadge(count);
    return count;
  });
}

function createCaptureId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

extensionApi.runtime.onInstalled.addListener(() => {
  restoreCaptureBadge().catch((error) => {
    console.error("Could not restore the capture count badge.", error);
  });
});

extensionApi.runtime.onStartup.addListener(() => {
  restoreCaptureBadge().catch((error) => {
    console.error("Could not restore the capture count badge.", error);
  });
});

extensionApi.commands.onCommand.addListener((command) => {
  if (command !== "capture-current-page") {
    return;
  }

  const actionApi = extensionApi.action || extensionApi.browserAction;
  const pendingFlag = extensionApi.storage.local.set({
    capturePageShortcutPending: true,
  });
  if (!actionApi || typeof actionApi.openPopup !== "function") {
    Promise.resolve(pendingFlag)
      .then(() => extensionApi.storage.local.set({ capturePageShortcutPending: false }))
      .catch((error) => {
        console.error("Could not clear the pending page-capture shortcut.", error);
      });
    console.error(
      "Could not open the page-capture popup.",
      new Error("Opening the extension popup from a shortcut is unsupported.")
    );
    return;
  }

  try {
    Promise.all([pendingFlag, Promise.resolve(actionApi.openPopup())]).catch(
      async (error) => {
        console.error("Could not open the page-capture popup.", error);
        try {
          await extensionApi.storage.local.set({ capturePageShortcutPending: false });
        } catch (storageError) {
          console.error("Could not clear the pending page-capture shortcut.", storageError);
        }
      }
    );
  } catch (error) {
    console.error("Could not open the page-capture popup.", error);
    pendingFlag
      .then(() => extensionApi.storage.local.set({ capturePageShortcutPending: false }))
      .catch((storageError) => {
        console.error("Could not clear the pending page-capture shortcut.", storageError);
      });
  }
});

extensionApi.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "CAPTURE_SAVED") {
    incrementCaptureCount()
      .then((count) => {
        sendResponse({ ok: true, count });
      })
      .catch((error) => {
        console.error("Could not update the capture count badge.", error);
        sendResponse({
          ok: false,
          error: "Could not update the capture count badge.",
        });
      });
    return true;
  }

  if (message.action === "START_PROFILE_CAPTURE") {
    if (sender.tab) {
      sendResponse({ ok: false, error: "Start capture from the extension popup." });
      return false;
    }

    const captureId = createCaptureId();
    const captureUrl = `${extensionApi.runtime.getURL(
      "capture.html"
    )}?captureId=${encodeURIComponent(captureId)}`;
    const pending = {
      config: {
        captureId,
        limit: message.limit,
        sourceTabId: message.sourceTabId,
        userId: message.userId,
        apiBaseUrl: message.apiBaseUrl,
      },
      progressTabId: undefined,
    };
    pendingCaptures.set(captureId, pending);

    extensionApi.tabs
      .create({ url: captureUrl, active: true })
      .then((tab) => {
        if (typeof tab.id !== "number") {
          throw new Error("The capture progress tab has no tab ID.");
        }
        pending.progressTabId = tab.id;
        sendResponse({ ok: true });
      })
      .catch((error) => {
        pendingCaptures.delete(captureId);
        console.error("Could not open the capture progress tab.", error);
        extensionApi.storage.local
          .set({
            captureStatus: {
              state: "failed",
              message: "Could not open the capture progress tab.",
              completed: 0,
              total: 0,
            },
          })
          .catch((statusError) => {
            console.error("Could not save capture failure status.", statusError);
          });
        sendResponse({
          ok: false,
          error: "Could not open the capture progress tab.",
        });
      });
    return true;
  }

  if (message.action === "CAPTURE_READY") {
    const pending = pendingCaptures.get(message.captureId);
    if (!pending) {
      sendResponse({
        ok: false,
        error: "The capture session expired. Start again from the extension popup.",
      });
      return false;
    }

    sendResponse({
      ok: true,
      config: { ...pending.config, captureId: message.captureId },
    });
    return false;
  }

  if (message.action === "CANCEL_PROFILE_CAPTURE") {
    const activeCapture = Array.from(pendingCaptures.values()).find(
      (pending) => typeof pending.progressTabId === "number"
    );
    if (!activeCapture) {
      sendResponse({ ok: false, error: "No profile capture is running." });
      return false;
    }

    extensionApi.storage.local
      .set({ profileCaptureCancel: activeCapture.config.captureId })
      .then(() => sendResponse({ ok: true }))
      .catch((error) => {
        console.error("Could not stop profile capture.", error);
        sendResponse({
          ok: false,
          error: "Could not stop profile capture.",
        });
      });
    return true;
  }

  if (message.action === "PROFILE_CAPTURE_FINISHED") {
    pendingCaptures.delete(message.captureId);
    extensionApi.storage.local
      .set({ profileCaptureCancel: null })
      .catch((error) => {
        console.error("Could not clear the profile capture cancellation flag.", error);
      });
    return false;
  }

  return false;
});
