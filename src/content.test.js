export {};

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const addMessageListener = jest.fn();
const linkedInWindow = {
  location: {
    href: "https://www.linkedin.com/search/results/people/?keywords=engineer",
    origin: "https://www.linkedin.com",
    pathname: "/search/results/people/",
  },
};

vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "../public/js/content.js"), "utf8"),
  {
    chrome: { runtime: { onMessage: { addListener: addMessageListener } } },
    document,
    URL,
    window: linkedInWindow,
  }
);
const onMessage = addMessageListener.mock.calls[0][0];

beforeEach(() => {
  document.body.innerHTML = "";
  linkedInWindow.location.href =
    "https://www.linkedin.com/search/results/people/?keywords=engineer";
  linkedInWindow.location.pathname = "/search/results/people/";
  Object.defineProperty(HTMLElement.prototype, "getClientRects", {
    configurable: true,
    value: () => [{ width: 1, height: 1 }],
  });
});

test("collects unique LinkedIn profile links from a people results page", () => {
  document.body.innerHTML = `
    <main>
      <a href="https://www.linkedin.com/in/alex-doe/?trk=one">Alex</a>
      <a href="https://www.linkedin.com/in/alex-doe/?trk=two">Alex again</a>
      <a href="https://www.linkedin.com/company/acme/">Company</a>
      <a href="https://example.com/in/not-linkedin/">External</a>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SEARCH_PROFILE_URLS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    urls: ["https://www.linkedin.com/in/alex-doe/"],
  });
});

test("collects a LinkedIn profile link with additional anchor classes and spans", () => {
  document.body.innerHTML = `
    <main>
      <a class="ekfewa ekfewj ekfewr ekfkgx" href="https://www.linkedin.com/in/haseen-s-520a31227/">
        Haseen S<span class="ekfjq2 ekfkdr"> </span>
        <span class="ekfiac ekfazm ekfkdr" role="img" aria-label="Verified"></span>
      </a>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SEARCH_PROFILE_URLS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    urls: ["https://www.linkedin.com/in/haseen-s-520a31227/"],
  });
});

test("does not collect links outside a LinkedIn people results page", () => {
  linkedInWindow.location.pathname = "/feed/";
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SEARCH_PROFILE_URLS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error: "Open a LinkedIn people-search results page first.",
  });
});

test("does not collect links from a nested non-results route", () => {
  linkedInWindow.location.pathname = "/search/results/people/detail/";
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SEARCH_PROFILE_URLS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error: "Open a LinkedIn people-search results page first.",
  });
});

test("extracts name and visible profile details", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/in/alex-doe/";
  linkedInWindow.location.pathname = "/in/alex-doe/";
  document.body.innerHTML = `
    <main>
      <section>
        <h2>Alex Maria de Doe</h2>
        <div class="text-body-medium break-words">Staff Engineer</div>
        <span class="text-body-small inline t-black--light break-words">Seattle, Washington</span>
      </section>
      <section>
        <h2>Experience</h2>
        <ul>
          <li>
            <a href="https://www.linkedin.com/company/acme/">Acme, Inc.</a>
            <span>Staff Engineer · Full-time</span>
            <span>Jan 2022 - Present</span>
          </li>
        </ul>
      </section>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_PROFILE" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    profile: {
      first_name: "Alex",
      last_name: "Maria de Doe",
      headline: "Staff Engineer",
      current_company: "Acme, Inc.",
      location: "Seattle, Washington",
    },
  });
});

test("returns empty strings for profile details that are not visible", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/in/alex-doe/";
  linkedInWindow.location.pathname = "/in/alex-doe/";
  document.body.innerHTML = `
    <main>
      <h2>Alex Doe</h2>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_PROFILE" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    profile: {
      first_name: "Alex",
      last_name: "Doe",
      headline: "",
      current_company: "",
      location: "",
    },
  });
});

test("reads headline and location in the profile intro DOM order", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/in/alex-doe/";
  linkedInWindow.location.pathname = "/in/alex-doe/";
  document.body.innerHTML = `
    <main>
      <div>
        <div>
          <div>
            <a><div><div><h2>Alex Doe</h2></div></div></a>
          </div>
          <div>Audio player</div>
          <p>He/Him</p>
          <div><p>· 1st</p></div>
          <p>· 2nd</p>
        </div>
        <p>Enterprise Account Executive | AI-first GTM</p>
        <p>Example University</p>
        <div><p>Greater Bengaluru Area</p></div>
      </div>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_PROFILE" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    profile: {
      first_name: "Alex",
      last_name: "Doe",
      headline: "Enterprise Account Executive | AI-first GTM",
      current_company: "",
      location: "Greater Bengaluru Area",
    },
  });
});

test("does not use a heading other than h2 as the profile name", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/in/alex-doe/";
  linkedInWindow.location.pathname = "/in/alex-doe/";
  document.body.innerHTML = `
    <main>
      <h1>Alex Maria de Doe</h1>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_PROFILE" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error:
      "The profile name is not visible. Wait for the page to finish loading and try again.",
  });
});

test("rejects profile-detail capture on non-profile LinkedIn URLs", () => {
  linkedInWindow.location.pathname = "/search/results/people/";
  document.body.innerHTML = "<main><h2>Search Results</h2></main>";
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_PROFILE" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error: "Open a LinkedIn profile page first.",
  });
});
