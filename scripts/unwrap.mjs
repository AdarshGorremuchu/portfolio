// After `next build`: the page ships no React runtime (unstable_runtimeJS: false), so
// Next's <div id="__next"> wrapper and its __NEXT_DATA__ blob do nothing. Remove them so
// body holds only header.nav, main, footer.closing and nav.actionbar, as the Taste kit's
// CSS (:root:has(> body > nav.actionbar)) and its checker expect.
import fs from "node:fs";
import crypto from "node:crypto";
for (const file of ["out/index.html", "out/404.html", "out/404/index.html", "out/privacy/index.html"]) {
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, "utf8");
  const open = '<div id="__next">';
  const i = html.indexOf(open);
  if (i >= 0) {
    const end = html.indexOf("</body>");
    const tail = html.slice(i + open.length, end);
    const close = tail.lastIndexOf("</div>");
    html = html.slice(0, i) + tail.slice(0, close) + tail.slice(close + 6) + html.slice(end);
  }
  html = html.replace(/<script id="__NEXT_DATA__"[^>]*>[\s\S]*?<\/script>/, "");
  fs.writeFileSync(file, html);
  console.log("unwrapped", file);
}

// Guard: every inline script must be allowed by its hash in vercel.json's Content-Security-Policy,
// or the browser would block it on the live site. Fail the build instead of shipping that.
const csp = JSON.parse(fs.readFileSync("vercel.json", "utf8")).headers
  .flatMap((h) => h.headers).find((h) => h.key === "Content-Security-Policy").value;
for (const file of ["out/index.html", "out/privacy/index.html"]) {
  const html = fs.readFileSync(file, "utf8");
  for (const [, attrs, body] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/src=|application\/(ld\+)?json/.test(attrs) || !body.trim()) continue;
    const hash = "'sha256-" + crypto.createHash("sha256").update(body).digest("base64") + "'";
    if (!csp.includes(hash)) { console.error(`CSP: ${file} has an inline script not in vercel.json: ${hash}`); process.exit(1); }
  }
}
console.log("csp: every inline script is allowed by hash");
