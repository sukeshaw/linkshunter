export type AuthPage = "sign-in" | "sign-up";

export function getAuthPageUrl(currentUrl: string, page: AuthPage) {
  const url = new URL(currentUrl);
  url.searchParams.set("settings", "1");
  if (page === "sign-up") {
    url.searchParams.set("auth", "sign-up");
  } else {
    url.searchParams.delete("auth");
  }
  return url.toString();
}
