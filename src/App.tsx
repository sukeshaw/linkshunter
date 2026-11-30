import "./App.css";
import {
  ClerkProvider,
  SignIn,
  SignUp,
  useAuth,
} from "@clerk/chrome-extension";
import { useState } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { getAuthPageUrl } from "./authUrls";
import Content from "./Content";

const publishableKey = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY || "";
const AUTH_SUCCESS_REDIRECT_URL = "https://jobexporter.vercel.app/";
const isSettingsPage =
  new URLSearchParams(window.location.search).get("settings") === "1";

declare const browser: typeof chrome | undefined;

function SignedOutView() {
  const [error, setError] = useState("");

  if (isSettingsPage) {
    return (
      <div className="sign-in">
        <p>Sign in to Links Hunter.</p>
        <SignIn
          routing="virtual"
          forceRedirectUrl={AUTH_SUCCESS_REDIRECT_URL}
          signUpUrl={getAuthPageUrl(window.location.href, "sign-up")}
          fallbackRedirectUrl={AUTH_SUCCESS_REDIRECT_URL}
        />
      </div>
    );
  }

  const openSignIn = async () => {
    setError("");
    try {
      const extensionApi =
        typeof browser === "undefined" ? chrome : (browser as typeof chrome);
      await extensionApi.runtime.openOptionsPage();
    } catch (openError: unknown) {
      setError(
        openError instanceof Error
          ? openError.message
          : "Could not open the sign-in page."
      );
    }
  };

  return (
    <div className="sign-in-prompt">
      <p>Sign in to continue. Clerk opens the full-page sign-in view.</p>
      <button type="button" className="primary-button" onClick={openSignIn}>
        Open sign-in page
      </button>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ClerkApp() {
  const signInRedirectUrl = getAuthPageUrl(window.location.href, "sign-in");
  const clerkRedirectProps = {
    afterSignOutUrl: signInRedirectUrl,
    allowedRedirectOrigins: [new URL(AUTH_SUCCESS_REDIRECT_URL).origin],
    signInForceRedirectUrl: AUTH_SUCCESS_REDIRECT_URL,
    signInFallbackRedirectUrl: AUTH_SUCCESS_REDIRECT_URL,
    signUpForceRedirectUrl: AUTH_SUCCESS_REDIRECT_URL,
    signUpFallbackRedirectUrl: AUTH_SUCCESS_REDIRECT_URL,
  };

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      {...clerkRedirectProps}
    >
      <main className={`App${isSettingsPage ? " settings-view" : ""}`}>
        <header className="App-header">
          <h1>Links Hunter</h1>
          <p>Save profiles from your LinkedIn search results.</p>
        </header>
        <Routes>
          <Route
            path="/sign-up/*"
            element={
              <SignUp
                routing="virtual"
                signInUrl={signInRedirectUrl}
                forceRedirectUrl={AUTH_SUCCESS_REDIRECT_URL}
                fallbackRedirectUrl={AUTH_SUCCESS_REDIRECT_URL}
              />
            }
          />
          <Route
            path="/*"
            element={<AuthenticatedContent />}
          />
        </Routes>
      </main>
    </ClerkProvider>
  );
}

function AuthenticatedContent() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) {
    return <p role="status">Loading sign-in status...</p>;
  }
  return isSignedIn ? <Content /> : <SignedOutView />;
}

function App() {
  if (!publishableKey) {
    return (
      <main className="App configuration-error">
        <h1>Links Hunter setup required</h1>
        <p>
          Set <code>REACT_APP_CLERK_PUBLISHABLE_KEY</code> to your Clerk
          publishable key, then build the extension again.
        </p>
      </main>
    );
  }

  const initialRoute =
    new URLSearchParams(window.location.search).get("auth") === "sign-up"
      ? "/sign-up"
      : "/";

  return (
    <MemoryRouter initialEntries={[initialRoute]}>
      <ClerkApp />
    </MemoryRouter>
  );
}

export default App;
