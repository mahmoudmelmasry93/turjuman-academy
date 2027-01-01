/* Rattil Quran Academy — 2027-01-01
   The old address (turjuman-academy.pages.dev, and its preview subdomains) has
   to answer a real HTTP 301 to the new one so directory listings and search
   engines follow it, not just a browser. Both Pages projects build from this
   repo, so the rule checks the hostname: the new site is untouched. */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "turjuman-academy.pages.dev" || url.hostname.endsWith(".turjuman-academy.pages.dev")) {
    return Response.redirect("https://rattilquranacademy.pages.dev" + url.pathname + url.search, 301);
  }
  return context.next();
}
