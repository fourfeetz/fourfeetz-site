import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { petCareBusinessInsights, petCareBusinessInsightSlugs } from "../../lib/petCareBusinessInsights.ts";

test("new pet owner and business guides have paired, localized articles and real contextual link labels", async () => {
  const registry = await readFile(new URL("../../lib/searchFocusedInsights.ts", import.meta.url), "utf8");
  assert.match(registry, /\.\.\.petCareBusinessInsightSlugs/);
  assert.match(registry, /\.\.\.petCareBusinessInsights/);
  for (const slug of petCareBusinessInsightSlugs) {
    for (const locale of ["en", "ko"] as const) {
      const article = petCareBusinessInsights[slug][locale];
      assert.equal(article.slug, slug);
      assert.ok(article.sections.length >= 5);
      assert.ok(article.faqs.length >= 3);
      assert.equal(new Set(article.sections.map(section => section.id)).size, article.sections.length);
      assert.ok(article.title.length > 15 && article.description.length > 40);
      const allLinks = article.sections.flatMap(section => ("links" in section ? section.links : []) ?? []);
      for (const section of article.sections) {
        if ("links" in section) for (const link of section.links ?? []) {
          assert.ok(section.paragraphs.some(paragraph => paragraph.includes(link.text)), `Missing visible link label ${slug}: ${link.text}`);
        }
      }
      assert.ok(allLinks.some(link => link.href.startsWith(locale === "ko" ? "/ko/store/" : "/store/")));
      const route = await readFile(new URL(`../../app/${locale === "ko" ? "ko/" : ""}insights/${slug}/page.tsx`, import.meta.url), "utf8");
      assert.ok(route.includes(`createSearchFocusedInsightMetadata("${slug}", "${locale}")`));
      assert.ok(route.includes(`language="${locale}"`));
    }
  }
});

test("both kit guides point to the matching free preview and product per locale", () => {
  const kits = [
    ["pet-sitter-checklist-care-log", "pet-care-record-kit"],
    ["pet-grooming-business-operations-templates", "pet-business-content-kit"],
  ] as const;
  for (const [slug, product] of kits) for (const language of ["ko", "en"] as const) {
    const article = petCareBusinessInsights[slug][language];
    const links = article.sections.flatMap(section => ("links" in section ? section.links : []) ?? []);
    assert.ok(links.some(link => link.href === `/downloads/store/${product}-preview-${language}.pdf`));
    assert.ok(links.some(link => link.href === `${language === "ko" ? "/ko" : ""}/store/${product}`));
  }
});
