/* eslint-disable no-undef */

function visibleText(element) {
  if (!element || element.getClientRects().length === 0) {
    return "";
  }
  return (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim();
}

function firstVisibleText(root, selectors) {
  for (const selector of selectors) {
    const text = visibleText(root.querySelector(selector));
    if (text) {
      return text;
    }
  }
  return "";
}

function isProfileMetadata(text) {
  return (
    /^(he|she|they|ze|xe)\s*\/\s*(him|her|them|zir|xem)$/i.test(text) ||
    /^(?:·\s*)?(?:1st|2nd|3rd)$/i.test(text)
  );
}

function findProfileIntroDetails(main, nameHeading) {
  let container = nameHeading.parentElement;
  while (container && main.contains(container)) {
    const children = Array.from(container.children);
    const nameBlock = children.find(
      (child) => child === nameHeading || child.contains(nameHeading)
    );
    if (nameBlock) {
      const following = children.slice(children.indexOf(nameBlock) + 1);
      const headline = following.find(
        (child) =>
          child.tagName === "P" &&
          visibleText(child) &&
          !isProfileMetadata(visibleText(child))
      );
      if (headline) {
        const afterHeadline = following.slice(following.indexOf(headline) + 1);
        const locationBlock = afterHeadline.find(
          (child) => child.tagName !== "P" && visibleText(child.querySelector("p"))
        );
        const location =
          visibleText(locationBlock && locationBlock.querySelector("p")) ||
          visibleText(afterHeadline.find((child) => child.tagName === "P"));
        return { headline: visibleText(headline), location };
      }
    }

    if (container === main) {
      break;
    }
    container = container.parentElement;
  }
  return { headline: "", location: "" };
}

function findCurrentCompany(main, introSection) {
  const introCompanyLink = () =>
    Array.from(introSection.querySelectorAll('a[href*="/company/"]')).find(
      (link) => visibleText(link)
    );
  const experienceSection = Array.from(main.querySelectorAll("section")).find(
    (section) =>
      visibleText(section.querySelector("h2")).toLowerCase() === "experience"
  );
  if (!experienceSection) {
    return (
      visibleText(introCompanyLink()) ||
      firstVisibleText(introSection, ["[data-test-current-company]"])
    );
  }

  const experienceEntries = Array.from(experienceSection.querySelectorAll("li"))
    .filter((entry) => visibleText(entry));
  const currentEntry =
    experienceEntries.find((entry) => /\b(present|current)\b/i.test(visibleText(entry))) ||
    experienceEntries[0];
  if (!currentEntry) {
    return (
      visibleText(introCompanyLink()) ||
      firstVisibleText(introSection, ["[data-test-current-company]"])
    );
  }

  const companyLink = Array.from(
    currentEntry.querySelectorAll('a[href*="/company/"]')
  ).find((link) => visibleText(link));
  if (companyLink) {
    return visibleText(companyLink);
  }

  const companyLine = Array.from(currentEntry.querySelectorAll("span")).find(
    (span) => visibleText(span).includes(" · ")
  );
  if (companyLine) {
    return visibleText(companyLine).split(" · ")[0].trim();
  }
  return firstVisibleText(currentEntry, ["[data-test-company-name]"]);
}

function normalizeProfileUrl(value) {
  try {
    const url = new URL(value, window.location.origin);
    if (
      !/(^|\.)linkedin\.com$/i.test(url.hostname) ||
      !/^\/in\/[^/]+\/?$/i.test(url.pathname)
    ) {
      return null;
    }
    return `https://www.linkedin.com${url.pathname.replace(/\/?$/, "/")}`;
  } catch (error) {
    return null;
  }
}

function findVisibleProfileUrls() {
  if (!/^\/search\/results\/people\/?$/i.test(window.location.pathname)) {
    return { ok: false, error: "Open a LinkedIn people-search results page first." };
  }

  const urls = [];
  const seen = new Set();
  for (const link of document.querySelectorAll('main a[href*="/in/"]')) {
    if (link.getClientRects().length === 0) {
      continue;
    }
    const profileUrl = normalizeProfileUrl(link.href);
    if (profileUrl && !seen.has(profileUrl)) {
      seen.add(profileUrl);
      urls.push(profileUrl);
    }
  }
  return { ok: true, urls };
}

function findProfileData() {
  if (!/^\/in\/[^/]+\/?$/i.test(window.location.pathname)) {
    return {
      ok: false,
      error: "Open a LinkedIn profile page first.",
    };
  }

  const main = document.querySelector("main");
  if (!main) {
    return { ok: false, error: "Could not read the LinkedIn profile page." };
  }

  const nameHeading = main.querySelector("h2");
  const fullName = visibleText(nameHeading);
  if (!fullName) {
    return {
      ok: false,
      error: "The profile name is not visible. Wait for the page to finish loading and try again.",
    };
  }

  const [firstName, ...lastNameParts] = fullName.split(/\s+/);
  const introSection = nameHeading.closest("section") || main;
  const introDetails = findProfileIntroDetails(main, nameHeading);

  return {
    ok: true,
    profile: {
      first_name: firstName,
      last_name: lastNameParts.join(" "),
      headline: firstVisibleText(introSection, [
        "[data-test-profile-headline]",
        ".text-body-medium.break-words",
        '[class*="text-body-medium"]',
      ]) || introDetails.headline,
      current_company: findCurrentCompany(main, introSection),
      location: firstVisibleText(introSection, [
        "[data-test-profile-location]",
        ".text-body-small.inline.t-black--light.break-words",
        '[class*="text-body-small"][class*="t-black--light"]',
      ]) || introDetails.location,
    },
  };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "GET_SEARCH_PROFILE_URLS") {
    sendResponse(findVisibleProfileUrls());
  } else if (message.action === "CAPTURE_PROFILE") {
    sendResponse(findProfileData());
  }
});