import "./App.css";
import React, { lazy, Suspense } from "react";
import { MemoryRouter } from "react-router-dom";

const ClerkApp = lazy(() => import("./ClerkApp"));
const publishableKey = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY || "";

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
      <Suspense
        fallback={
          <main className="App">
            <header className="App-header">
              <h1>Links Hunter</h1>
            </header>
            <p role="status">Loading extension...</p>
          </main>
        }
      >
        <ClerkApp />
      </Suspense>
    </MemoryRouter>
  );
}

export default App;
