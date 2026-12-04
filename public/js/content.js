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
  const introCompanyLogoCard = () =>
    Array.from(introSection.querySelectorAll('[role="button"]')).find((card) =>
      card.querySelector('img[src*="company-logo"]')
    );
  const findIntroCompany = () => {
    const companyCard = introCompanyLogoCard();
    return (
      visibleText(introCompanyLink()) ||
      firstVisibleText(introSection, ["[data-test-current-company]"]) ||
      visibleText(companyCard && (companyCard.querySelector("p") || companyCard))
    );
  };
  const experienceSection = Array.from(main.querySelectorAll("section")).find(
    (section) =>
      visibleText(section.querySelector("h2")).toLowerCase() === "experience"
  );
  if (!experienceSection) {
    return findIntroCompany();
  }

  const experienceEntries = Array.from(experienceSection.querySelectorAll("li"))
    .filter((entry) => visibleText(entry));
  const currentEntry =
    experienceEntries.find((entry) => /\b(present|current)\b/i.test(visibleText(entry))) ||
    experienceEntries[0];
  if (!currentEntry) {
    return findIntroCompany();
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
  return (
    firstVisibleText(currentEntry, ["[data-test-company-name]"]) ||
    findIntroCompany()
  );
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

function findSelectedJobResult() {
  if (!/^\/jobs\/search-results\/?$/i.test(window.location.pathname)) {
    return {
      ok: false,
      error: "Open a LinkedIn jobs search-results page first.",
    };
  }

  const selectedJobId = new URL(window.location.href).searchParams.get(
    "currentJobId"
  );
  if (!selectedJobId || !/^\d+$/.test(selectedJobId)) {
    return {
      ok: false,
      error: "Select a job from the LinkedIn search results first.",
    };
  }

  return {
    ok: true,
    job: {
      job_title: "",
      company_name: "",
      job_url: `https://www.linkedin.com/jobs/view/${selectedJobId}/`,
    },
  };
}

function normalizeJobUrl(value) {
  try {
    const url = new URL(value, window.location.origin);
    const jobMatch = url.pathname.match(/^\/jobs\/view\/(\d+)\/?$/i);
    if (!/(^|\.)linkedin\.com$/i.test(url.hostname) || !jobMatch) {
      return null;
    }
    return `https://www.linkedin.com/jobs/view/${jobMatch[1]}/`;
  } catch (error) {
    return null;
  }
}

function findVisibleJobUrls() {
  if (!/^\/jobs\/search-results\/?$/i.test(window.location.pathname)) {
    return {
      ok: false,
      error: "Open a LinkedIn jobs search-results page first.",
    };
  }

  const urls = [];
  const seen = new Set();
  for (const jobCard of document.querySelectorAll(
    '[componentkey^="job-card-component-ref-"]'
  )) {
    const componentKey = jobCard.getAttribute("componentkey") || "";
    const jobMatch = componentKey.match(/^job-card-component-ref-(\d+)$/i);
    if (!jobMatch) {
      continue;
    }
    const jobId = jobMatch[1];
    if (!seen.has(jobId)) {
      seen.add(jobId);
      urls.push(`https://www.linkedin.com/jobs/view/${jobId}/`);
    }
  }
  return { ok: true, urls };
}

function findJobDetails() {
  const jobMatch = window.location.pathname.match(/^\/jobs\/view\/(\d+)\/?$/i);
  if (!jobMatch) {
    return { ok: false, error: "Open a LinkedIn job view page first." };
  }

  const main = document.querySelector("main");
  if (!main) {
    return { ok: false, error: "Could not read the LinkedIn job page." };
  }

  const companyLink = Array.from(
    main.querySelectorAll('a[href*="/company/"]')
  ).find((link) => visibleText(link));
  const companyParagraph = companyLink && companyLink.closest("p");
  const paragraphs = Array.from(main.querySelectorAll("p"));
  const verifiedTitle = main.querySelector('[aria-label="Verified job"]');
  const titleElement =
    main.querySelector("h1") ||
    main.querySelector("[data-test-job-title], [class*='job-title']") ||
    (verifiedTitle && verifiedTitle.closest("p")) ||
    (companyParagraph &&
      paragraphs
        .slice(paragraphs.indexOf(companyParagraph) + 1)
        .find((paragraph) => {
          const text = visibleText(paragraph);
          return (
            text &&
            !/\b(reposted|people clicked apply|applicants?|promoted by hirer|responses managed off linkedin)\b/i.test(
              text
            )
          );
        })) ||
    paragraphs.find((paragraph) => {
      const text = visibleText(paragraph);
      return (
        text &&
        !paragraph.closest('a[href*="/company/"]') &&
        !/\b(reposted|people clicked apply|applicants?|promoted by hirer|responses managed off linkedin)\b/i.test(
          text
        )
      );
    });
  const jobTitle = visibleText(titleElement);
  if (!jobTitle) {
    return {
      ok: false,
      error: "The job title is not visible. Wait for the page to finish loading and try again.",
    };
  }

  let header = titleElement.parentElement;
  while (header && main.contains(header)) {
    if (header.querySelector('a[href*="/company/"]')) {
      break;
    }
    if (header === main) {
      break;
    }
    header = header.parentElement;
  }
  header = header || main;
  const companyName = visibleText(companyLink);
  const followingParagraphs = Array.from(header.querySelectorAll("p")).filter(
    (paragraph) =>
      paragraph !== titleElement &&
      !titleElement.contains(paragraph) &&
      (titleElement.compareDocumentPosition(paragraph) & 4) !== 0
  );
  const locationFromParagraph = followingParagraphs
    .map((paragraph) => {
      const locationSpan = Array.from(paragraph.querySelectorAll("span"))
        .map(visibleText)
        .find(
          (text) =>
            text &&
            !/\b(reposted|people clicked apply|applicants?|ago|promoted by hirer|responses managed off linkedin)\b/i.test(
              text
            )
        );
      return (
        locationSpan ||
        visibleText(paragraph).split(/\s*[·|]\s*/)[0].trim()
      );
    })
    .find(Boolean) || "";
  const location =
    firstVisibleText(header, [
      "[data-test-job-location]",
      "[class*='top-card__location']",
      "[class*='job-location']",
    ]) || locationFromParagraph ||
    Array.from(
      header.querySelectorAll(
        "[class*='job-insight'], [class*='top-card__bullet'], li"
      )
    )
      .map(visibleText)
      .find(
        (text) =>
          text &&
          !/\b(full[- ]time|part[- ]time|contract|temporary|internship|volunteer)\b/i.test(
            text
          ) &&
          !text.toLowerCase().includes(jobTitle.toLowerCase()) &&
          (!companyName ||
            !text.toLowerCase().includes(companyName.toLowerCase()))
      ) || "";
  const employmentText =
    firstVisibleText(header, [
      "[data-test-employment-type]",
      "[class*='employment-type']",
    ]) ||
    Array.from(
      header.querySelectorAll(
        "[class*='job-insight'], [class*='top-card__bullet'], li, a[href*='/jobs/view/']"
      )
    )
      .map(visibleText)
      .find((text) =>
        /\b(full[- ]time|part[- ]time|contract|temporary|internship|volunteer)\b/i.test(
          text
        )
      ) || "";
  const employmentType =
    employmentText.match(
      /\b(full[- ]time|part[- ]time|contract|temporary|internship|volunteer)\b/i
    )?.[0] || "NA";

  return {
    ok: true,
    job: {
      job_title: jobTitle,
      company_name: companyName,
      job_url: `https://www.linkedin.com/jobs/view/${jobMatch[1]}/`,
      location,
      employment_type: employmentType,
    },
  };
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
  } else if (message.action === "GET_SEARCH_JOB_URLS") {
    sendResponse(findVisibleJobUrls());
  } else if (message.action === "GET_SELECTED_JOB_RESULT") {
    sendResponse(findSelectedJobResult());
  } else if (message.action === "CAPTURE_JOB_DETAILS") {
    sendResponse(findJobDetails());
  } else if (message.action === "CAPTURE_PROFILE") {
    sendResponse(findProfileData());
  }
});