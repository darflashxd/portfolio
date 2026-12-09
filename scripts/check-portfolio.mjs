import assert from "node:assert/strict";

const origin = process.env.PORTFOLIO_URL || "http://localhost:3000";
const routes = ["/", "/work/pomicat", "/work/the-poisoned-aur", "/work/csc-ctf-infrastructure"];

for (const route of routes) {
  const response = await fetch(new URL(route, origin));
  assert.equal(response.status, 200, `${route} must load`);
  const html = await response.text();
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${route} must have one H1`);
  assert.match(html, /id="main-content"/, `${route} must have a skip-link target`);
  assert.doesNotMatch(html, /<canvas\b|PRIVATE RESEARCH REPO|79 PRS MERGED/);
  if (route === "/") {
    assert.equal((html.match(/data-experience-id=/g) || []).length, 7, "All seven experiences must be visible");
    assert.match(html, /github.com\/darflashxd\/pulmoai/);
    assert.doesNotMatch(html, /Choose a portrait|Show next portrait|images%2Fprofile|images\/profile|images%2Fawards|images\/awards|exp-ncw/);
    assert.match(html, /cyber-frontier-2026-third-place.jpg/);
    assert.doesNotMatch(html, /Explore The Poisoned AUR evidence|Four trails to follow/);
    assert.match(html, /PomiCat preview/);
    assert.match(html, /Fictional chat excerpt/);
    assert.match(html, /\$4,800/);
    assert.match(html, /\$1,200/);
    assert.ok(html.indexOf('class="field-project project-pomicat"') < html.indexOf('class="field-project project-the-poisoned-aur"'), "PomiCat must appear first");
    assert.match(html, /class="hero-proof-badge"/);
    assert.match(html, /class="hero-proof-certificate"/);
    assert.doesNotMatch(html, /Contribution &amp; sources/);
    assert.match(html, /class="project-sources"/);
    assert.match(html, /Simulated investigation/);
    assert.doesNotMatch(html, /project-dfir-labs.jpg/);
    assert.equal((html.match(/class="certificate-open"/g) || []).length, 3, "Three document previews must be available");
    assert.doesNotMatch(html, /In my BINUS jacket|Building things\.|class="portrait"/);
    assert.doesNotMatch(html, /hero-project/);
    assert.match(html, /https:\/\/github.com\/darflashxd\/pomicat/);
    assert.match(html, /id="recognition-title"/);
    assert.match(html, /Cyber Frontier 2026/);
    assert.match(html, /Best CTF Solver/);
    assert.match(html, /Both recognitions were awarded to the team/);
    assert.match(html, /Read official results/);
    assert.match(html, /semarangkota\.go\.id\/en\/news\/seminar-cyber-resilience/);
    assert.match(html, /PETIR - nonce acak = k/);
    assert.match(html, /710141939/);
    assert.match(html, /National competition \/ Team award/);
    assert.match(html, /Verify on Credly/);
    assert.match(html, /9cdd0531-7a95-4d0c-8638-788d5d3ff3d8/);
    assert.match(html, /BTL1-Ahmad-Rafi-Sutanto\.pdf/);
    assert.doesNotMatch(html, /Certification not yet earned|Preparing for Blue Team/);
    assert.match(html, /Wreck-IT 7\.0 Finalist/);
    assert.match(html, /official PETIR member in October 2026/);
    assert.match(html, /Previously Apprentice/);
  }
  if (route === "/work/pomicat") {
    assert.match(html, /Hiding a number is not enough/);
    assert.match(html, /From the blog/);
    assert.match(html, /darflashxd.github.io\/pomicat/);
  }

  const assets = [...html.matchAll(/href="(\/(?:writeups\/[^"?]+\.pdf|certificates\/[^"?]+\.pdf|Resume_[^"?]+\.pdf))"/g)];
  for (const [, path] of assets) {
    const asset = await fetch(new URL(path, origin), { method: "HEAD" });
    assert.equal(asset.status, 200, `${path} must exist`);
    assert.match(asset.headers.get("content-type") || "", /application\/pdf/);
  }
  console.log(`PASS ${route}`);
}

const legacy = await fetch(new URL("/work/safeshare", origin), { redirect: "manual" });
assert.ok([301, 308].includes(legacy.status), "Legacy SafeShare URL must redirect");
assert.equal(new URL(legacy.headers.get("location"), origin).pathname, "/work/pomicat", "Legacy URL must redirect to PomiCat");
console.log("PASS legacy SafeShare URL redirects");

const missing = await fetch(new URL("/work/unknown-project", origin));
assert.equal(missing.status, 404, "Unknown projects must return 404");
console.log("PASS unknown project returns 404");
