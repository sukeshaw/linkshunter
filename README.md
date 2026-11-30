# Links Hunter

Links Hunter is a Chrome/Firefox extension for capturing a user-started batch
of LinkedIn profiles. It uses Clerk for extension sign-in.

## Build and install

1. Install dependencies with `npm ci`.
2. Set `REACT_APP_CLERK_PUBLISHABLE_KEY` to the Clerk publishable key for your
   `*.clerk.accounts.dev` instance in the shell used to build.
3. Run `npm run build` for an optimized Firefox production build, or
   `npm run build:watch` to rebuild that production build when files change.
   Both write to `build/` and activate the Firefox manifest. A successful
   production build also creates `links-hunter-v<manifest version>.zip` in the
   project root.
4. For a faster, unoptimized development build, run `npm run build:dev`. It
   writes to `build-dev/` and activates the Firefox manifest without changing
   the production build in `build/`.
5. In Firefox, load `build/` for production or `build-dev/` for development as
   a temporary add-on from `about:debugging`.
6. For Chrome, copy `public/manifest.json` to the chosen output directory's
   `manifest.json`, then load that directory as an unpacked extension.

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
   select **Start**.
3. Select **Save captured profiles** to send captured profiles to the API.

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
For each profile it reads the visible `h2` name, headline, current company,
and location. It splits the first word of the name into `first_name` and the
remaining words into `last_name`. Captured profile fields and URLs are stored
in extension storage. Select **Save captured profiles** in the popup to POST
each unsaved profile to
`https://linkshunter.vercel.app/api/profiles/<Clerk user ID>` in the production
build, or `http://localhost:3000/api/profiles/<Clerk user ID>` in development,
as JSON with `user_id`,
`first_name`, `last_name`, `headline`, `current_company`, `location`, and
`profile_url`. Fields that are not visible on a profile are saved as empty
strings. In development, the local API must be running and accept requests from
the extension.
Each successful profile is marked saved so that a later retry skips it.

LinkedIn may change its page structure; a missing visible `h2` profile name
stops the run with an error.