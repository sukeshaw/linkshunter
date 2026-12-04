export {};

const fs = require("fs");
const path = require("path");
const vm = require("vm");

test("opens profiles sequentially and saves each captured profile to the API", async () => {
  const consoleLog = jest.fn();
  const fetch = jest.fn().mockResolvedValue({ ok: true, status: 200 });
  const statusElement = { dataset: {}, textContent: "" };
  const storedValues = { capturedProfiles: [], savedProfileUrls: [] };
  const storageSet = jest.fn(async (values) => {
    Object.assign(storedValues, values);
  });
  const storageGet = jest.fn(async (keys) =>
    Object.fromEntries(keys.map((key) => [key, storedValues[key]]))
  );
  const runtimeSendMessage = jest.fn().mockResolvedValue({ ok: true, count: 1 });
  let nextTabId = 2;
  let capturedProfile = 0;
  const profiles = [
    "https://www.linkedin.com/in/alex-doe/",
    "https://www.linkedin.com/in/sam-lee/",
  ];
  const tabs = {
    onUpdated: {
      addListener: jest.fn(),
      removeListener: jest.fn(),
    },
    onRemoved: {
      addListener: jest.fn(),
      removeListener: jest.fn(),
    },
    get: jest.fn(async (tabId) => ({
      id: tabId,
      url: "https://www.linkedin.com/search/results/people/?keywords=engineer",
      status: "complete",
    })),
    sendMessage: jest.fn(async (_tabId, message) => {
      if (message.action === "GET_SEARCH_PROFILE_URLS") {
        return { ok: true, urls: profiles };
      }
      const profilesData = [
        {
          first_name: "Alex",
          last_name: "Doe",
          headline: "Staff Engineer",
          current_company: "Acme, Inc.",
          location: "Seattle, Washington",
        },
        {
          first_name: "Sam",
          last_name: "Lee",
          headline: "Product Designer",
          current_company: "Example Co.",
          location: "Toronto, Canada",
        },
      ];
      return { ok: true, profile: profilesData[capturedProfile++] };
    }),
    create: jest.fn(async () => ({ id: nextTabId++ })),
    remove: jest.fn().mockResolvedValue(undefined),
    update: jest.fn().mockResolvedValue(undefined),
  };
  const context = {
    chrome: {
      tabs,
      runtime: { sendMessage: runtimeSendMessage },
      storage: {
        local: { get: storageGet, set: storageSet },
        onChanged: { addListener: jest.fn() },
      },
    },
    document: { getElementById: jest.fn(() => statusElement) },
    fetch,
    URL,
    AbortController,
    window: { addEventListener: jest.fn() },
    console: { log: consoleLog, error: jest.fn() },
    setTimeout,
    clearTimeout,
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, "../public/js/capture.js"), "utf8"),
    context
  );

  await context.runCapture({
    sourceTabId: 1,
    limit: 10,
    userId: "user-123",
    apiBaseUrl: "http://localhost:3000",
  });

  expect(tabs.create.mock.calls).toEqual([
    [{ url: profiles[0], active: true }],
    [{ url: profiles[1], active: true }],
  ]);
  expect(tabs.remove.mock.calls).toEqual([[2], [3]]);
  expect(consoleLog.mock.calls).toEqual([
    [
      "LinkedIn profile captured:",
      {
        profileUrl: profiles[0],
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
      },
    ],
    [
      "LinkedIn profile captured:",
      {
        profileUrl: profiles[1],
        first_name: "Sam",
        last_name: "Lee",
        headline: "Product Designer",
        current_company: "Example Co.",
        location: "Toronto, Canada",
      },
    ],
  ]);
  expect(fetch).toHaveBeenCalledTimes(2);
  expect(runtimeSendMessage).toHaveBeenCalledTimes(2);
  expect(fetch).toHaveBeenNthCalledWith(
    1,
    "http://localhost:3000/api/profiles/user-123",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({
        user_id: "user-123",
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
        profile_url: profiles[0],
      }),
    })
  );
  expect(storedValues.capturedProfiles).toEqual([]);
  expect(storedValues.savedProfileUrls).toEqual(profiles);
  expect(storageSet).toHaveBeenCalledWith({
    capturedProfiles: [
      {
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
        profile_url: profiles[0],
      },
    ],
  });
  expect(storageSet).toHaveBeenCalledWith({
    capturedProfiles: [
      {
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
        profile_url: profiles[0],
      },
    ],
  });
  expect(storageSet).toHaveBeenCalledWith({
    capturedProfiles: [
      {
        first_name: "Sam",
        last_name: "Lee",
        headline: "Product Designer",
        current_company: "Example Co.",
        location: "Toronto, Canada",
        profile_url: profiles[1],
      },
    ],
  });
  expect(statusElement.textContent).toBe("Captured and saved 2 profiles.");
  expect(storageSet).toHaveBeenLastCalledWith({
    captureStatus: {
      state: "completed",
      message: "Captured and saved 2 profiles.",
      completed: 2,
      total: 2,
      captureType: "profiles",
    }
  });
});

test("stops the active profile tab and resets status when cancellation is requested", async () => {
  const listeners = { onRemoved: [], storageChanged: undefined };
  const storedValues = { capturedProfiles: [], savedProfileUrls: [] };
  const storageSet = jest.fn(async (values) => {
    Object.assign(storedValues, values);
  });
  const runtimeSendMessage = jest.fn(async (message) => {
    if (message.action === "CAPTURE_READY") {
      return {
        ok: true,
        config: {
          captureId: "capture-1",
          sourceTabId: 1,
          limit: 10,
          userId: "user-123",
          apiBaseUrl: "https://linkshunter.vercel.app",
        },
      };
    }
    return undefined;
  });
  const tabs = {
    onUpdated: { addListener: jest.fn(), removeListener: jest.fn() },
    onRemoved: {
      addListener: jest.fn((listener) => listeners.onRemoved.push(listener)),
      removeListener: jest.fn((listener) => {
        listeners.onRemoved = listeners.onRemoved.filter(
          (existing) => existing !== listener
        );
      }),
    },
    get: jest.fn(async (tabId) => {
      if (tabId === 1) {
        return {
          id: 1,
          url: "https://www.linkedin.com/search/results/people/",
          status: "complete",
        };
      }
      setTimeout(() => {
        listeners.storageChanged(
          { profileCaptureCancel: { newValue: "capture-1" } },
          "local"
        );
      }, 0);
      return { id: tabId, status: "loading" };
    }),
    sendMessage: jest.fn(async () => ({
      ok: true,
      urls: ["https://www.linkedin.com/in/alex-doe/"],
    })),
    create: jest.fn().mockResolvedValue({ id: 2 }),
    remove: jest.fn(async (tabId) => {
      for (const listener of listeners.onRemoved) {
        listener(tabId);
      }
    }),
    update: jest.fn().mockResolvedValue(undefined),
  };
  const context = {
    chrome: {
      tabs,
      runtime: { sendMessage: runtimeSendMessage },
      storage: {
        local: {
          get: jest.fn(async (keys) => {
            if (Array.isArray(keys)) {
              return Object.fromEntries(
                keys.map((key) => [key, storedValues[key]])
              );
            }
            return { [keys]: storedValues[keys] };
          }),
          set: storageSet,
        },
        onChanged: {
          addListener: jest.fn((listener) => {
            listeners.storageChanged = listener;
          }),
        },
      },
    },
    document: { getElementById: jest.fn(() => ({ dataset: {}, textContent: "" })) },
    fetch: jest.fn(),
    URL,
    AbortController,
    window: {
      location: {
        href: "chrome-extension://id/capture.html?captureId=capture-1",
      },
      addEventListener: jest.fn(),
    },
    console: { log: jest.fn(), error: jest.fn() },
    setTimeout,
    clearTimeout,
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, "../public/js/capture.js"), "utf8"),
    context
  );

  await context.startCapturePage();

  expect(tabs.create).toHaveBeenCalledWith({
    url: "https://www.linkedin.com/in/alex-doe/",
    active: true,
  });
  expect(tabs.remove).toHaveBeenCalledWith(2);
  expect(storedValues.captureStatus).toEqual({
    state: "idle",
    message: "Profile capture stopped.",
    completed: 0,
    total: 1,
    captureType: "profiles",
  });
  expect(runtimeSendMessage).toHaveBeenCalledWith({
    action: "PROFILE_CAPTURE_FINISHED",
    captureId: "capture-1",
  });
});
