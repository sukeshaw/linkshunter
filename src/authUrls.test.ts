import { getAuthPageUrl } from "./authUrls";

test("uses the current extension ID and page for Clerk fallback redirects", () => {
  expect(
    getAuthPageUrl(
      "chrome-extension://abcdefghijklmnopabcdefghijklmnop/build/index.html",
      "sign-in"
    )
  ).toBe(
    "chrome-extension://abcdefghijklmnopabcdefghijklmnop/build/index.html?settings=1"
  );
});
