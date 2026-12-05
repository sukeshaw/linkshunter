# Links Hunter

Links Hunter is a Chrome/Firefox extension for capturing a user-started batch
of LinkedIn profiles. It uses Clerk for extension sign-in.

## Version 1.3.2

- Capture the current LinkedIn page with **Alt+Shift+C**; the extension badge
  counts successfully saved profiles and jobs.
- Capture multiple jobs from LinkedIn job search results, processing each
  visible job card sequentially.
- Stop and reset a running profile batch capture from the popup.
- Open Links Hunter from the popup to view or export saved data.

## Build and install

1. Install dependencies with `npm ci`.
2. Set `REACT_APP_CLERK_PUBLISHABLE_KEY` to the Clerk publishable key for your
   `*.clerk.accounts.dev` instance in the shell used to build.
3. Run `npm run build` for an optimized Firefox production build, or
   `npm run build:chrome` for an optimized Chrome production build.
   The Firefox build writes to `build/` and creates
   `links-hunter-v<manifest version>.zip`. The Chrome build writes to
   `build-chrome/` and creates
   `links-hunter-chrome-v<manifest version>.zip` in the project root. Both
   production builds omit the localhost API host permission.
   Run `npm run build:watch` to rebuild the Firefox production build when files
   change.
4. For a faster, unoptimized development build, run `npm run build:dev`. It
   writes to `build-dev/` and activates the Firefox manifest without changing
   the production build in `build/`.
5. In Firefox, load `build/` for production or `build-dev/` for development as
   a temporary add-on from `about:debugging`.
6. In Chrome, open `chrome://extensions`, enable **Developer mode**, and select
   **Load unpacked** to load `build-chrome/`.

For PowerShell, set the build variable with
`$env:REACT_APP_CLERK_PUBLISHABLE_KEY = "pk_test_..."`. Do not put a Clerk
secret key in the extension.

Add the installed extension's origin to the allowed origins for your Clerk
instance. For Chrome, use the `chrome-extension://<extension-id>` origin; for
Firefox, use the add-on's `moz-extension://` origin. If your Clerk Frontend API
uses a custom domain instead of `*.clerk.accounts.dev`, add that domain to the
manifest host permissions as well.

To prepare the Firefox copy in PowerShell:

```powershell
Copy-Item -Recurse .\build .\build-firefox
Copy-Item .\build-firefox\manifest.firefox.json .\build-firefox\manifest.json -Force
```

## Use

1. Select **Open sign-in page** in the extension popup. Sign-in opens in the
   full-page extension settings view.
2. To capture one profile, open its LinkedIn profile page and select
   **Capture this page**. To capture a batch, open a LinkedIn **People** search
   results page, such as
   `https://www.linkedin.com/search/results/people/?keywords=engineer`, and
   select **Start Multiple Profile Capture**. Successfully captured profiles
   are sent to the API automatically.
3. On LinkedIn jobs search results, select **Multiple Jobs Capture** to capture
   up to 10 visible jobs sequentially. The extension opens each job in a
   temporary background tab to capture its title, company, location, employment
   type, and job link, then closes the tab. To capture a single job, open its
   view page or select it in search results and use **Capture this page**.
4. Press **Alt+Shift+C** to trigger **Capture this page** from the keyboard.
   The extension icon badge counts successfully saved captures. Check or change
   the shortcut at `chrome://extensions/shortcuts` if Chrome leaves it
   unassigned.

The sign-in page uses the same Clerk extension provider and storage as the
popup; after signing in, close the tab and reopen the extension. Add the
installed extension's origin to the Clerk instance's allowed origins.
After either sign-in or sign-up, Clerk redirects the user to
`https://jobexporter.vercel.app/`.

Clerk's current Chrome extension SDK does not support Google OAuth as a
standalone extension sign-in method. OAuth requires Clerk Sync Host with a web
app using the same Clerk instance. The settings tab prevents popup closure but
does not bypass this Clerk limitation. Without Sync Host, use a supported
standalone method such as email/password, email OTP, or passkeys.

The extension reads visible profile links from the active People search page,
deduplicates them, and processes at most 10 per run in sequential, visible tabs.
For each profile it reads the visible `h2` name, headline (the profile
designation), current company, and location. When the current company is shown
in the profile intro company-logo card instead of an experience section or
company link, it reads the visible company name from that card. It splits the
first word of the name into `first_name` and the
remaining words into `last_name`. Captured profile fields and URLs are stored
in extension storage, and each successfully captured profile is automatically
POSTed to
`https://linkshunter.vercel.app/api/profiles/<Clerk user ID>` in the production
build, or `http://localhost:3000/api/profiles/<Clerk user ID>` in development,
as JSON with `user_id`, `first_name`, `last_name`, `headline`,
`current_company`, `location`, and `profile_url`. Fields that are not visible
on a profile are saved as empty strings. In development, the local API must be
running and accept requests from the extension.
Each successful profile is marked saved so a later retry skips it. If an API
save fails, the captured details remain in extension storage; retry a single
profile by capturing it again, or retry pending profiles by starting a batch.
Job results are POSTed to
`https://linkshunter.vercel.app/api/jobs` in production or
`http://localhost:3000/api/jobs` in development, as JSON with `user_id`,
`company_name`, `title`, `post_url`, `location`, and `employment_type`. Failed
job submissions remain in extension storage and can be retried by selecting
**Capture this page** again.

LinkedIn may change its page structure; a missing visible `h2` profile name
stops the run with an error.