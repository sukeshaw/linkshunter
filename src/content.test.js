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

test("uses currentJobId to build the selected job view URL", () => {
  linkedInWindow.location.href =
    "https://www.linkedin.com/jobs/search-results/?keywords=engineer&currentJobId=4481112705";
  linkedInWindow.location.pathname = "/jobs/search-results/";
  document.body.innerHTML = `
    <main>
      <div componentkey="job-card-component-ref-4481112705">
        <p><span aria-hidden="true">Senior UI Engineer - Web</span></p>
        <p><a href="https://www.linkedin.com/company/movado-group-inc/life/">Movado Group, Inc</a></p>
      </div>
      <div componentkey="job-card-component-ref-4481112705">
        <p><span aria-hidden="true">Duplicate result</span></p>
      </div>
      <div componentkey="job-card-component-ref-555000">
        <p><span aria-hidden="true">Another Job</span></p>
      </div>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SELECTED_JOB_RESULT" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    job: {
      job_title: "",
      company_name: "",
      job_url: "https://www.linkedin.com/jobs/view/4481112705/",
    },
  });
});

test("collects unique visible LinkedIn job URLs from a jobs results page", () => {
  linkedInWindow.location.pathname = "/jobs/search-results/";
  document.body.innerHTML = `
    <main>
      <div componentkey="job-card-component-ref-123">
        <p><a href="/jobs/view/123/">Job one</a></p>
      </div>
      <div componentkey="job-card-component-ref-123">
        <p>Duplicate job card</p>
      </div>
      <div componentkey="job-card-component-ref-456">
        <p>Job two without a detail link</p>
      </div>
      <div componentkey="job-card-component-ref-not-a-number">
        <p>Invalid job card</p>
      </div>
      <div componentkey="other-component-ref-789">
        <p>Unrelated component</p>
      </div>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SEARCH_JOB_URLS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    urls: [
      "https://www.linkedin.com/jobs/view/123/",
      "https://www.linkedin.com/jobs/view/456/",
    ],
  });
});

test("does not collect job URLs outside a LinkedIn jobs results page", () => {
  linkedInWindow.location.pathname = "/jobs/view/123/";
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SEARCH_JOB_URLS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error: "Open a LinkedIn jobs search-results page first.",
  });
});

test("uses currentJobId even when job cards have not rendered yet", () => {
  linkedInWindow.location.href =
    "https://www.linkedin.com/jobs/search-results/?keywords=engineer&currentJobId=4446441642";
  linkedInWindow.location.pathname = "/jobs/search-results/";
  document.body.innerHTML = "";
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SELECTED_JOB_RESULT" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    job: {
      job_title: "",
      company_name: "",
      job_url: "https://www.linkedin.com/jobs/view/4446441642/",
    },
  });
});

test("captures job details from a LinkedIn job view page", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/jobs/view/4446441642/";
  linkedInWindow.location.pathname = "/jobs/view/4446441642/";
  document.body.innerHTML = `
    <main>
      <section>
        <h1>Senior Software Engineer</h1>
        <a href="https://www.linkedin.com/company/acme/">Acme</a>
        <span data-test-job-location>Seattle, WA</span>
        <span data-test-employment-type>Full-time</span>
      </section>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_JOB_DETAILS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    job: {
      job_title: "Senior Software Engineer",
      company_name: "Acme",
      job_url: "https://www.linkedin.com/jobs/view/4446441642/",
      location: "Seattle, WA",
      employment_type: "Full-time",
    },
  });
});

test("captures job details from LinkedIn's generated-class job header markup", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/jobs/view/4446441642/";
  linkedInWindow.location.pathname = "/jobs/view/4446441642/";
  document.body.innerHTML = `
    <main>
      <div>
        <div>
          <a href="https://www.linkedin.com/company/deloitte/life/"
             aria-label="Company, Deloitte."
             componentkey="auto-binding-4446441642">
            <p>Deloitte</p>
          </a>
        </div>
        <div>
          <p>
            Specialist Deputy Manager - Full Stack Web Developer - Brand,
            Marketing and Communication
            <a href="#"><span role="img" aria-label="Verified job"></span></a>
          </p>
        </div>
        <p>
          <span>Bengaluru, Karnataka, India</span>
          <span> · </span>
          <span>Reposted 2 weeks ago</span>
          <span> · </span>
          <span>Over 100 people clicked apply</span>
        </p>
        <a href="https://www.linkedin.com/jobs/view/4446441642/?alternateChannel=search">
          <span>
            <svg aria-hidden="true"></svg>
            <span>Full-time</span>
          </span>
        </a>
      </div>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_JOB_DETAILS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    job: {
      job_title:
        "Specialist Deputy Manager - Full Stack Web Developer - Brand, Marketing and Communication",
      company_name: "Deloitte",
      job_url: "https://www.linkedin.com/jobs/view/4446441642/",
      location: "Bengaluru, Karnataka, India",
      employment_type: "Full-time",
    },
  });
});

test("uses NA when employment type is missing from the job view page", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/jobs/view/4446441642/";
  linkedInWindow.location.pathname = "/jobs/view/4446441642/";
  document.body.innerHTML = `
    <main>
      <section>
        <h1>Senior Software Engineer</h1>
        <a href="https://www.linkedin.com/company/acme/">Acme</a>
        <span data-test-job-location>Seattle, WA</span>
      </section>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_JOB_DETAILS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    job: {
      job_title: "Senior Software Engineer",
      company_name: "Acme",
      job_url: "https://www.linkedin.com/jobs/view/4446441642/",
      location: "Seattle, WA",
      employment_type: "NA",
    },
  });
});

test("requires a visible job title on a LinkedIn job view page", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/jobs/view/4446441642/";
  linkedInWindow.location.pathname = "/jobs/view/4446441642/";
  document.body.innerHTML = "<main><h1></h1></main>";
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_JOB_DETAILS" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error:
      "The job title is not visible. Wait for the page to finish loading and try again.",
  });
});

test("requires a selected job on the jobs search-results page", () => {
  linkedInWindow.location.href =
    "https://www.linkedin.com/jobs/search-results/?keywords=engineer";
  linkedInWindow.location.pathname = "/jobs/search-results/";
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SELECTED_JOB_RESULT" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error: "Select a job from the LinkedIn search results first.",
  });
});

test("rejects job collection outside the jobs search-results page", () => {
  linkedInWindow.location.pathname = "/jobs/";
  const sendResponse = jest.fn();

  onMessage({ action: "GET_SELECTED_JOB_RESULT" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: false,
    error: "Open a LinkedIn jobs search-results page first.",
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

test("captures the company from a profile intro company-logo card", () => {
  linkedInWindow.location.href = "https://www.linkedin.com/in/sasi-ganesh/";
  linkedInWindow.location.pathname = "/in/sasi-ganesh/";
  document.body.innerHTML = `
    <main>
      <div>
        <h2>SASI GANESH</h2>
        <p>· 2nd</p>
        <p>Business Development | Inside Sales</p>
        <p>College of Engineering, Guindy</p>
        <div><p>Greater Chennai Area</p></div>
        <div role="button">
          <figure>
            <img src="https://media.licdn.com/company-logo_100_100/company-logo.png" />
          </figure>
          <p><span>College of Engineering, Guindy</span></p>
        </div>
      </div>
    </main>
  `;
  const sendResponse = jest.fn();

  onMessage({ action: "CAPTURE_PROFILE" }, {}, sendResponse);

  expect(sendResponse).toHaveBeenCalledWith({
    ok: true,
    profile: {
      first_name: "SASI",
      last_name: "GANESH",
      headline: "Business Development | Inside Sales",
      current_company: "College of Engineering, Guindy",
      location: "Greater Chennai Area",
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
