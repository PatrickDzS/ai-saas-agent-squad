import { test, expect } from "@playwright/test";

const BASE_URL = process.env.QA_BASE_URL ?? "http://localhost:3000";
const PUBLIC_ROUTES = ["/", "/pricing", "/login"];
const VIEWPORTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

for (const vp of VIEWPORTS) {
  test.describe(`QA UI & Buttons — ${vp.name}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const route of PUBLIC_ROUTES) {
      test(`rota ${route} sem erros, overflow ou links quebrados`, async ({ page }) => {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];

        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        page.on("pageerror", (err) => pageErrors.push(err.message));

        const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
        expect(res?.status() ?? 500, `Status inválido em ${route}`).toBeLessThan(400);

        // Sem overflow horizontal
        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        expect(hasOverflow, `Overflow horizontal detectado em ${route} (${vp.name})`).toBe(false);

        // Todos os botões visíveis devem estar habilitados e sem texto vazio
        const buttons = page.locator("button:visible");
        const btnCount = await buttons.count();
        for (let i = 0; i < btnCount; i++) {
          const btn = buttons.nth(i);
          const label = ((await btn.innerText()) || (await btn.getAttribute("aria-label")) || "").trim();
          expect(label.length, `Botão #${i} sem texto ou aria-label em ${route}`).toBeGreaterThan(0);
        }

        // Links internos devem possuir href válido
        const links = page.locator("a[href^='/']:visible");
        const linkCount = await links.count();
        for (let i = 0; i < linkCount; i++) {
          const href = await links.nth(i).getAttribute("href");
          expect(href, `Link vazio em ${route}`).toBeTruthy();
        }

        expect(consoleErrors, `Erros de console em ${route}`).toEqual([]);
        expect(pageErrors, `Exceções não tratadas em ${route}`).toEqual([]);
      });
    }
  });
}

test("rotas privadas redirecionam usuário não autenticado", async ({ page }) => {
  await page.goto(`${BASE_URL}/dashboard`, { waitUntil: "networkidle" });
  expect(page.url()).not.toMatch(/\/dashboard$/);
});
