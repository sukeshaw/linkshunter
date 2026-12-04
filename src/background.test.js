export {};

const fs = require("fs");
const path = require("path");
const vm = require("vm");

test("shortcut opens the popup and saved captures increment the action badge", async () => {
  const listeners = {};
  const storedValues = { captureCount: 0 };
  const storageSet = jest.fn(async (values) => {
    Object.assign(storedValues, values);
  });
  const setBadgeText = jest.fn().mockResolvedValue(undefined);
  const openPopup = jest.fn().mockResolvedValue(undefined);
  const chromeApi = {
    action: { openPopup, setBadgeText },
    commands: {
      onCommand: {
        addListener: jest.fn((listener) => {
          listeners.command = listener;
        }),
      },
    },
    runtime: {
      onInstalled: { addListener: jest.fn() },
      onStartup: { addListener: jest.fn() },
      onMessage: {
        addListener: jest.fn((listener) => {
          listeners.message = listener;
        }),
      },
      getURL: jest.fn(),
    },
    storage: {
      local: {
        get: jest.fn(async (key) => ({ [key]: storedValues[key] })),
        set: storageSet,
      },
    },
    tabs: { create: jest.fn() },
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, "../public/js/back.js"), "utf8"),
    { chrome: chromeApi, console }
  );

  listeners.command("capture-current-page");
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(storageSet).toHaveBeenCalledWith({ capturePageShortcutPending: true });
  expect(openPopup).toHaveBeenCalledTimes(1);

  const recordCapture = () =>
    new Promise((resolve) => {
      expect(
        listeners.message({ action: "CAPTURE_SAVED" }, {}, resolve)
      ).toBe(true);
    });
  const responses = await Promise.all([recordCapture(), recordCapture()]);
  expect(responses).toEqual([
    { ok: true, count: 1 },
    { ok: true, count: 2 },
  ]);
  expect(storedValues.captureCount).toBe(2);
  expect(setBadgeText.mock.calls).toEqual([[{ text: "1" }], [{ text: "2" }]]);
});

test("cancelling profile capture persists a cancellation signal for the progress tab", async () => {
  const listeners = {};
  const storedValues = { captureCount: 0 };
  const storageSet = jest.fn(async (values) => {
    Object.assign(storedValues, values);
  });
  const tabsCreate = jest.fn().mockResolvedValue({ id: 44 });
  const chromeApi = {
    action: { setBadgeText: jest.fn().mockResolvedValue(undefined) },
    commands: { onCommand: { addListener: jest.fn() } },
    runtime: {
      onInstalled: { addListener: jest.fn() },
      onStartup: { addListener: jest.fn() },
      onMessage: {
        addListener: jest.fn((listener) => {
          listeners.message = listener;
        }),
      },
      getURL: jest.fn((url) => `chrome-extension://id/${url}`),
    },
    storage: {
      local: {
        get: jest.fn(async (key) => ({ [key]: storedValues[key] })),
        set: storageSet,
      },
    },
    tabs: { create: tabsCreate },
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, "../public/js/back.js"), "utf8"),
    { chrome: chromeApi, console }
  );

  const started = await new Promise((resolve) => {
    expect(
      listeners.message(
        {
          action: "START_PROFILE_CAPTURE",
          sourceTabId: 7,
          limit: 10,
          userId: "user-123",
          apiBaseUrl: "https://linkshunter.vercel.app",
        },
        {},
        resolve
      )
    ).toBe(true);
  });
  expect(started).toEqual({ ok: true });

  const response = await new Promise((resolve) => {
    expect(
      listeners.message({ action: "CANCEL_PROFILE_CAPTURE" }, {}, resolve)
    ).toBe(true);
  });

  expect(response).toEqual({ ok: true });
  const captureId = new URL(tabsCreate.mock.calls[0][0].url).searchParams.get(
    "captureId"
  );
  expect(storedValues.profileCaptureCancel).toBe(captureId);
});
