export {};

import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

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

function installChromeMock(
  tabUrl,
  profileResponse,
  initialCapturedProfiles = [],
  initialSavedUrls = [],
  initialProfileUrls = []
) {
  const storageSet = jest.fn().mockResolvedValue(undefined);
  const chromeApi = {
    storage: {
      local: {
        get: jest.fn(async (keys) => {
          if (keys === "capturedProfiles") {
            return { capturedProfiles: initialCapturedProfiles };
          }
          if (Array.isArray(keys)) {
            return {
              capturedProfiles: initialCapturedProfiles,
              savedProfileUrls: initialSavedUrls,
              profileUrls: initialProfileUrls,
            };
          }
          return {};
        }),
        set: storageSet,
      },
      onChanged: {
        addListener: jest.fn(),
        removeListener: jest.fn(),
      },
    },
    tabs: {
      query: jest.fn().mockResolvedValue([{ id: 7, url: tabUrl }]),
      sendMessage: jest.fn().mockResolvedValue(profileResponse),
    },
  };
  Object.defineProperty(global, "chrome", {
    configurable: true,
    value: chromeApi,
  });
  return { chromeApi, storageSet };
}

test("captures a valid active profile page into extension storage", async () => {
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
  expect(
    screen.getByRole("button", { name: "Save 1 captured profile(s)" })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Use Save captured profiles to send it to the API/)
  ).toBeInTheDocument();
});

test("does not capture details when the active URL is not a LinkedIn profile", async () => {
  const { chromeApi, storageSet } = installChromeMock(
    "https://www.linkedin.com/search/results/people/",
    { ok: true, profile: { first_name: "Search" } }
  );
  render(<Content />);

  fireEvent.click(screen.getByRole("button", { name: "Capture this page" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Open a LinkedIn profile page first."
  );
  expect(chromeApi.tabs.sendMessage).not.toHaveBeenCalled();
  expect(storageSet).not.toHaveBeenCalled();
});

test("clears a profile from extension storage after the API saves it", async () => {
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
    null,
    [profile],
    [],
    ["https://www.linkedin.com/in/previous-search-result/"]
  );
  const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    status: 200,
  });
  render(<Content />);

  const saveButton = await screen.findByRole("button", {
    name: "Save 1 captured profile(s)",
  });
  fireEvent.click(saveButton);

  await waitFor(() => {
    expect(storageSet).toHaveBeenCalledWith({ capturedProfiles: [] });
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
    await screen.findByRole("button", { name: "Save 0 captured profile(s)" })
  ).toBeInTheDocument();
  await waitFor(() => {
    expect(storageSet).toHaveBeenCalledWith({ profileUrls: [] });
    expect(screen.queryByText(/Found 1 profile link/)).not.toBeInTheDocument();
  });
  fetchMock.mockRestore();
});
