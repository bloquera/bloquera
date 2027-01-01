import { expect, test } from "@playwright/test";

test("keeps the homepage pilot theme opt-in and loads its fonts on demand", async ({ page }) => {
  for (const path of ["/auth/login", "/"]) {
    await page.goto(path);
    await expect(page.locator("body")).toHaveCSS("font-family", /Helvetica/);
    await expect(page.locator("[data-bloquera-theme]")).toHaveCount(0);
    expect(await page.evaluate(() => {
      return getComputedStyle(document.body).getPropertyValue("--bloquera-text-primary");
    })).toBe("");
  }

  const result = await page.evaluate(async () => {
    // Phase 1 ships no themed UI. Mount a probe in the browser, not an app route.
    const theme = document.createElement("div");
    theme.setAttribute("data-bloquera-theme", "");
    const reading = document.createElement("p");
    const label = document.createElement("span");
    reading.textContent = "Learn crypto";
    reading.style.fontFamily = "var(--bloquera-font-reading)";
    reading.style.color = "var(--bloquera-text-primary)";
    label.textContent = "LESSON 01";
    label.style.fontFamily = "var(--bloquera-font-label)";
    theme.append(reading, label);
    document.body.append(theme);

    const loadedFonts = await Promise.all([reading, label].map(async (element) => {
      const family = getComputedStyle(element).fontFamily.split(",")[0];
      const faces = await document.fonts.load(`400 16px ${family}`, element.textContent ?? "");
      return faces.map((face) => face.status);
    }));
    return {
      loadedFonts,
      readingColor: getComputedStyle(reading).color,
      bodyToken: getComputedStyle(document.body).getPropertyValue("--bloquera-text-primary"),
    };
  });

  for (const faces of result.loadedFonts) {
    expect(faces).toContain("loaded");
  }
  expect(result.readingColor).toBe("rgb(0, 21, 88)");
  expect(result.bodyToken).toBe("");
  await expect(page.locator("body")).toHaveCSS("font-family", /Helvetica/);
});
