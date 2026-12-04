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
      storage: { local: { get: storageGet, set: storageSet } },
    },
    document: { getElementById: jest.fn(() => statusElement) },
    fetch,
    URL,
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
    }
  });
});
