/* eslint-disable no-undef */

const extensionApi = typeof browser === "undefined" ? chrome : browser;
const pendingCaptures = new Map();

function createCaptureId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

extensionApi.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "START_PROFILE_CAPTURE") {
    if (sender.tab) {
      sendResponse({ ok: false, error: "Start capture from the extension popup." });
      return false;
    }

    const captureId = createCaptureId();
    const captureUrl = `${extensionApi.runtime.getURL(
      "capture.html"
    )}?captureId=${encodeURIComponent(captureId)}`;
    pendingCaptures.set(captureId, {
      config: {
        limit: message.limit,
        sourceTabId: message.sourceTabId,
        userId: message.userId,
        apiBaseUrl: message.apiBaseUrl,
      },
    });

    sendResponse({ ok: true });
    extensionApi.tabs
      .create({ url: captureUrl, active: true })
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
      });
    return false;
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

    pendingCaptures.delete(message.captureId);
    sendResponse({ ok: true, config: pending.config });
    return false;
  }

  return false;
});
