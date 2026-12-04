export {};

import React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";

jest.mock("@clerk/chrome-extension", () => ({
  useClerk: () => ({ signOut: jest.fn() }),
  useUser: () => ({
    user: {
      id: "user-123",
      primaryEmailAddress: { emailAddress: "user@example.com" },
    },
  }),
}));

const Content = require("./Content").default;

test("links to the website for viewing and exporting saved data", async () => {
  installChromeMock("https://www.linkedin.com/feed/", {});
  render(<Content />);

  await screen.findByRole("button", { name: "Start Multiple Profile Capture" });
  expect(
    screen.getByRole("link", { name: "View or export your saved data on Links Hunter" })
  ).toHaveAttribute("href", "https://linkshunter.vercel.app");
  expect(
    screen.getByRole("img", { name: /Privacy information:.*deleted at any time/ })
  ).toHaveAttribute(
    "title",
    "Captured profile and job details are saved to your account automatically and can be deleted at any time. If a save fails, the details remain in extension storage so you can retry by capturing the page again."
  );
});

test("shows sign out as a top-right icon with the signed-in email tooltip", async () => {
  installChromeMock("https://www.linkedin.com/feed/", {});
  render(<Content />);

  await screen.findByRole("button", { name: "Start Multiple Profile Capture" });
  const signOutButton = screen.getByRole("button", { name: "Sign out" });
  expect(signOutButton).toHaveAttribute(
    "title",
    "Signed in as user@example.com. Click to sign out."
  );
  expect(screen.queryByText(/Signed in as user@example\.com/)).not.toBeInTheDocument();
  expect(signOutButton.querySelector("svg")).toBeInTheDocument();
});

function installChromeMock(
  tabUrl,
  profileResponse,
  initialCapturedProfiles = [],
  initialSavedUrls = [],
  initialProfileUrls = [],
  initialCapturedJobs = [],
  initialSavedJobUrls = []
) {
  const storedValues = {
    capturedProfiles: initialCapturedProfiles,
    savedProfileUrls: initialSavedUrls,
    profileUrls: initialProfileUrls,
    capturedJobs: initialCapturedJobs,
    savedJobUrls: initialSavedJobUrls,
  };
  const storageSet = jest.fn(async (values) => {
    Object.assign(storedValues, values);
  });
  const chromeApi = {
    runtime: {
      sendMessage: jest.fn().mockResolvedValue({ ok: true, count: 1 }),
    },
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
        addListener: jest.fn(),
        removeListener: jest.fn(),
      },
    },
    tabs: {
      onUpdated: {
        addListener: jest.fn(),
        removeListener: jest.fn(),
      },
      query: jest.fn().mockResolvedValue([{ id: 7, url: tabUrl }]),
      sendMessage: jest.fn().mockResolvedValue(profileResponse),
      get: jest.fn().mockResolvedValue({ id: 8, status: "complete" }),
      create: jest.fn().mockResolvedValue({ id: 8 }),
      remove: jest.fn().mockResolvedValue(undefined),
    },
  };
  Object.defineProperty(global, "chrome", {
    configurable: true,
    value: chromeApi,
  });
  return { chromeApi, storageSet, storedValues };
}

test("automatically saves a successfully captured active profile", async () => {
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/in/alex-doe/?trk=profile",
    {
      ok: true,
      profile: {
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
      },
    }
  );
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    status: 200,
  });
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  await waitFor(() => {
    expect(storageSet).toHaveBeenCalledWith({
      capturedProfiles: [
        {
          first_name: "Alex",
          last_name: "Doe",
          headline: "Staff Engineer",
          current_company: "Acme, Inc.",
          location: "Seattle, Washington",
          profile_url: "https://www.linkedin.com/in/alex-doe/",
        },
      ],
    });
  });
  expect(chromeApi.tabs.sendMessage).toHaveBeenCalledWith(7, {
    action: "CAPTURE_PROFILE",
  });
  expect(chromeApi.runtime.sendMessage).toHaveBeenCalledWith({
    action: "CAPTURE_SAVED",
  });
  expect(fetchMock).toHaveBeenCalledWith(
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
        profile_url: "https://www.linkedin.com/in/alex-doe/",
      }),
    })
  );
  expect(
    await screen.findByText("Captured and saved Alex Doe.")
  ).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /Save .*captured profile/ })).toBeNull();
  expect(storageSet).toHaveBeenCalledWith({
    capturedProfiles: [],
    savedProfileUrls: ["https://www.linkedin.com/in/alex-doe/"],
  });
  fetchMock.mockRestore();
});

test("runs page capture when the keyboard shortcut is pending", async () => {
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/in/alex-doe/",
    {
      ok: true,
      profile: {
        first_name: "Alex",
        last_name: "Doe",
      },
    }
  );
  await chromeApi.storage.local.set({ capturePageShortcutPending: true });
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    status: 200,
  });

  render(<Content />);

  await waitFor(() => {
    expect(chromeApi.tabs.sendMessage).toHaveBeenCalledWith(7, {
      action: "CAPTURE_PROFILE",
    });
  });
  expect(storageSet).toHaveBeenCalledWith({ capturePageShortcutPending: false });
  expect(chromeApi.runtime.sendMessage).toHaveBeenCalledWith({
    action: "CAPTURE_SAVED",
  });
  expect(fetchMock).toHaveBeenCalledTimes(1);
  fetchMock.mockRestore();
});

test.each([
  ["profile details", "https://www.linkedin.com/in/sudeep-sagar-ab2802291/"],
  ["job details", "https://www.linkedin.com/jobs/view/4494705120/?"],
])("shows only page capture on LinkedIn %s pages", async (_pageType, tabUrl) => {
  installChromeMock(tabUrl, {});
  render(<Content />);

  await waitFor(() => {
    expect(
      screen.getByRole("button", { name: "Capture this page" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Start Multiple Profile Capture" })
    ).not.toBeInTheDocument();
  });
});

test("keeps multiple profile capture available on people search results", async () => {
  installChromeMock(
    "https://www.linkedin.com/search/results/people/?keywords=engineer",
    {}
  );
  render(<Content />);

  expect(
    await screen.findByRole("button", { name: "Start Multiple Profile Capture" })
  ).toBeInTheDocument();
});

test("shows stop and reset while a profile batch capture is running", async () => {
  const { chromeApi, storedValues } = installChromeMock(
    "https://www.linkedin.com/search/results/people/?keywords=engineer",
    {}
  );
  storedValues.captureStatus = {
    state: "running",
    message: "Capturing LinkedIn profiles...",
    completed: 1,
    total: 5,
    captureType: "profiles",
  };
  render(<Content />);

  fireEvent.click(
    await screen.findByRole("button", { name: "Stop capture and reset" })
  );

  await waitFor(() => {
    expect(chromeApi.runtime.sendMessage).toHaveBeenCalledWith({
      action: "CANCEL_PROFILE_CAPTURE",
    });
  });
});

test("captures jobs from jobs search results one at a time", async () => {
  const firstJobUrl = "https://www.linkedin.com/jobs/view/123/";
  const secondJobUrl = "https://www.linkedin.com/jobs/view/456/";
  const jobs = {
    8: {
      job_title: "Frontend Engineer",
      company_name: "Acme",
      job_url: firstJobUrl,
      location: "Seattle, WA",
      employment_type: "Full-time",
    },
    9: {
      job_title: "Product Designer",
      company_name: "Example Co.",
      job_url: secondJobUrl,
      location: "Toronto, Canada",
      employment_type: "Contract",
    },
  };
  const sequence = [];
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/jobs/search-results/?keywords=engineer",
    {}
  );
  let nextTabId = 8;
  chromeApi.tabs.create.mockImplementation(async ({ url }) => {
    sequence.push(`open:${url}`);
    return { id: nextTabId++ };
  });
  chromeApi.tabs.remove.mockImplementation(async (tabId) => {
    sequence.push(`close:${tabId}`);
  });
  chromeApi.tabs.sendMessage.mockImplementation(async (tabId, message) => {
    if (tabId === 7 && message.action === "GET_SEARCH_JOB_URLS") {
      return { ok: true, urls: [firstJobUrl, secondJobUrl] };
    }
    if (message.action === "CAPTURE_JOB_DETAILS") {
      sequence.push(`capture:${tabId}`);
      return { ok: true, job: jobs[tabId] };
    }
    return undefined;
  });
  const fetchMock = jest.spyOn(global, "fetch").mockImplementation(
    async (_url, options) => {
      const body = JSON.parse(options.body);
      sequence.push(`save:${body.title}`);
      return { ok: true, status: 200 };
    }
  );
  render(<Content />);

  fireEvent.click(
    await screen.findByRole("button", { name: "Multiple Jobs Capture" })
  );

  expect(await screen.findByText("Captured and saved 2 jobs.")).toBeInTheDocument();
  expect(sequence).toEqual([
    `open:${firstJobUrl}`,
    "capture:8",
    "save:Frontend Engineer",
    "close:8",
    `open:${secondJobUrl}`,
    "capture:9",
    "save:Product Designer",
    "close:9",
  ]);
  expect(chromeApi.runtime.sendMessage).toHaveBeenCalledTimes(2);
  expect(storageSet).toHaveBeenCalledWith({
    capturedJobs: [],
    savedJobUrls: [firstJobUrl, secondJobUrl],
  });
  fetchMock.mockRestore();
});

test("opens the selected job in a temporary tab and saves its detail-page fields", async () => {
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/jobs/search-results/?keywords=developer&currentJobId=123"
  );
  const selectedJob = {
    job_title: "Search result title",
    company_name: "Search result company",
    job_url: "https://www.linkedin.com/jobs/view/123/",
  };
  const job = {
    job_title: "Frontend Engineer",
    company_name: "Acme",
    job_url: selectedJob.job_url,
    location: "Seattle, WA",
    employment_type: "Full-time",
  };
  chromeApi.tabs.sendMessage.mockImplementation(async (tabId, message) => {
    if (tabId === 7 && message.action === "GET_SELECTED_JOB_RESULT") {
      return { ok: true, job: selectedJob };
    }
    if (tabId === 8 && message.action === "CAPTURE_JOB_DETAILS") {
      return { ok: true, job };
    }
    return undefined;
  });
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    status: 200,
  });
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  expect(await screen.findByText("Saved job: Frontend Engineer.")).toBeInTheDocument();
  expect(chromeApi.tabs.sendMessage).toHaveBeenCalledWith(7, {
    action: "GET_SELECTED_JOB_RESULT",
  });
  expect(chromeApi.tabs.create).toHaveBeenCalledWith({
    url: selectedJob.job_url,
    active: false,
  });
  expect(chromeApi.tabs.sendMessage).toHaveBeenCalledWith(8, {
    action: "CAPTURE_JOB_DETAILS",
  });
  expect(chromeApi.tabs.remove).toHaveBeenCalledWith(8);
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3000/api/jobs",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({
        user_id: "user-123",
        title: "Frontend Engineer",
        company_name: "Acme",
        post_url: "https://www.linkedin.com/jobs/view/123/",
        location: "Seattle, WA",
        employment_type: "Full-time",
      }),
    })
  );
  expect(storageSet).toHaveBeenCalledWith({
    capturedJobs: [],
    savedJobUrls: ["https://www.linkedin.com/jobs/view/123/"],
  });
  fetchMock.mockRestore();
});

test("captures and saves a job directly from its open view page", async () => {
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/jobs/view/4446441642/"
  );
  const job = {
    job_title: "Senior Software Engineer",
    company_name: "Acme",
    job_url: "https://www.linkedin.com/jobs/view/4446441642/",
    location: "Seattle, WA",
    employment_type: "Full-time",
  };
  chromeApi.tabs.sendMessage.mockResolvedValue({ ok: true, job });
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    status: 200,
  });
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  expect(await screen.findByText("Saved job: Senior Software Engineer.")).toBeInTheDocument();
  expect(chromeApi.tabs.sendMessage).toHaveBeenCalledWith(7, {
    action: "CAPTURE_JOB_DETAILS",
  });
  expect(chromeApi.tabs.create).not.toHaveBeenCalled();
  expect(chromeApi.tabs.remove).not.toHaveBeenCalled();
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3000/api/jobs",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({
        user_id: "user-123",
        title: "Senior Software Engineer",
        company_name: "Acme",
        post_url: job.job_url,
        location: "Seattle, WA",
        employment_type: "Full-time",
      }),
    })
  );
  expect(storageSet).toHaveBeenCalledWith({
    capturedJobs: [],
    savedJobUrls: [job.job_url],
  });
  fetchMock.mockRestore();
});

test("shows job-specific save errors and keeps jobs available for retry", async () => {
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/jobs/search-results/"
  );
  const selectedJob = {
    job_title: "Frontend Engineer",
    company_name: "Acme",
    job_url: "https://www.linkedin.com/jobs/view/123/",
  };
  const jobs = [
    {
      ...selectedJob,
      location: "Seattle, WA",
      employment_type: "Full-time",
    },
  ];
  chromeApi.tabs.sendMessage.mockImplementation(async (tabId, message) => {
    if (tabId === 7 && message.action === "GET_SELECTED_JOB_RESULT") {
      return { ok: true, job: selectedJob };
    }
    if (tabId === 8 && message.action === "CAPTURE_JOB_DETAILS") {
      return { ok: true, job: jobs[0] };
    }
    return undefined;
  });
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: false,
    status: 503,
  });
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  expect(
    await screen.findByText(
      'API request failed with status 503 for job "Frontend Engineer".'
    )
  ).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(storageSet).toHaveBeenCalledWith({ capturedJobs: jobs });
  fetchMock.mockRestore();
});

test("does not capture details when the active URL is not a LinkedIn profile", async () => {
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/search/results/people/",
    { ok: true, profile: { first_name: "Search" } }
  );
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  const expectedMessage =
    "Open a LinkedIn profile, jobs search-results page, or job view page first.";
  expect(await screen.findByText(expectedMessage)).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(chromeApi.tabs.sendMessage).not.toHaveBeenCalled();
  expect(storageSet).toHaveBeenCalledWith({
    captureStatus: {
      state: "failed",
      message: expectedMessage,
    },
  });
});

test("does not show a failed batch start message twice", async () => {
  const message = "Open a LinkedIn people-search results page first.";
  const { chromeApi } = installChromeMock(
    "https://www.linkedin.com/feed/",
    { ok: false, error: message }
  );
  render(<Content />);

  fireEvent.click(
    await screen.findByRole("button", { name: "Start Multiple Profile Capture" })
  );

  expect(await screen.findByRole("alert")).toHaveTextContent(message);
  const onStorageChanged = chromeApi.storage.onChanged.addListener.mock.calls[0][0];
  act(() => {
    onStorageChanged(
      {
        captureStatus: {
          newValue: { state: "failed", message },
        },
      },
      "local"
    );
  });

  expect(screen.getAllByText(message)).toHaveLength(1);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

test("keeps captured details when the automatic API save fails", async () => {
  const { storageSet } = installChromeMock(
    "https://www.linkedin.com/in/alex-doe/",
    {
      ok: true,
      profile: {
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
      },
    }
  );
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: false,
    status: 503,
  });
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  expect(
    await screen.findByText(/API request failed with status 503/)
  ).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(storageSet).toHaveBeenCalledWith({
    capturedProfiles: [
      {
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
        profile_url: "https://www.linkedin.com/in/alex-doe/",
      },
    ],
  });
  expect(
    screen.queryByRole("button", { name: /Save .*captured profile/ })
  ).toBeNull();
  fetchMock.mockRestore();
});

test("retries saving a previously captured profile when captured again", async () => {
  const profile = {
    first_name: "Alex",
    last_name: "Doe",
    headline: "Staff Engineer",
    current_company: "Acme, Inc.",
    location: "Seattle, Washington",
    profile_url: "https://www.linkedin.com/in/alex-doe/",
  };
  const { storageSet } = installChromeMock(
    "https://www.linkedin.com/in/alex-doe/",
    {
      ok: true,
      profile: {
        first_name: "Alex",
        last_name: "Doe",
        headline: "Staff Engineer",
        current_company: "Acme, Inc.",
        location: "Seattle, Washington",
      },
    },
    [profile],
    [],
    ["https://www.linkedin.com/in/previous-search-result/"]
  );
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    status: 200,
  });
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  await waitFor(() => {
    expect(storageSet).toHaveBeenCalledWith({
      capturedProfiles: [],
      savedProfileUrls: ["https://www.linkedin.com/in/alex-doe/"],
    });
  });
  expect(fetchMock).toHaveBeenCalledWith(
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
        profile_url: "https://www.linkedin.com/in/alex-doe/",
      }),
    })
  );
  expect(await screen.findByText("Saved the captured profile.")).toBeInTheDocument();
  fetchMock.mockRestore();
});
