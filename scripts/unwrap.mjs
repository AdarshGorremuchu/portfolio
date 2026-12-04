// After `next build`: the page ships no React runtime (unstable_runtimeJS: false), so
// Next's <div id="__next"> wrapper and its __NEXT_DATA__ blob do nothing. Remove them so
// body holds only header.nav, main, footer.closing and nav.actionbar, as the Taste kit's
// CSS (:root:has(> body > nav.actionbar)) and its checker expect.
import fs from "node:fs";
for (const file of ["out/index.html", "out/404.html"]) {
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
