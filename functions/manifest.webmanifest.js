/* The installed app's name follows the reader's language, so an Arabic user
   sees «أكاديمية رتل» and an English user sees "Rattil Quran Academy" — both in
   the app icon label and in the "from …" line iOS shows above a notification. */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  let lang = (url.searchParams.get("lang") || "").toLowerCase();
  if (!lang) {
    const cookie = context.request.headers.get("cookie") || "";
    const m = cookie.match(/(?:^|;\s*)turjuman-lang=(ar|en)/i);
    if (m) lang = m[1].toLowerCase();
    else lang = /^ar/i.test(context.request.headers.get("accept-language") || "") ? "ar" : "en";
  }
  const ar = lang !== "en";
  const body = {
    /* Only the short brand name: iOS prints the app name under every
       notification, so it must not repeat «أكاديمية». */
    name: ar ? "رتل" : "Rattil",
    short_name: ar ? "رتل" : "Rattil",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F8F3E8",
    theme_color: "#5E1A2C",
    dir: ar ? "rtl" : "ltr",
    lang: ar ? "ar" : "en",
    icons: [
      { src: "/assets/logo-app-2.png?v=126", sizes: "512x512", type: "image/png" }
    ]
  };
  return new Response(JSON.stringify(body), {
    headers: {
      "content-type": "application/manifest+json; charset=utf-8",
      "cache-control": "public, max-age=300"
    }
  });
}
