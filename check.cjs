const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const sharp = require("sharp");

const baseURL = process.env.TEST_URL || "http://127.0.0.1:3000";
const widths = [1440, 390, 768, 320, 900];

async function openHome(page, path = "/") {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const progress = document.getElementById("progress");
    const header = document.querySelector("header");
    const tagline = document.querySelector(".hero-copy p");
    return (
      progress?.style.transform &&
      getComputedStyle(header).opacity === "1" &&
      getComputedStyle(tagline).opacity === "1"
    );
  });
}

async function checkLayout(page, width) {
  assert.equal(await page.locator("html").getAttribute("lang"), "ru");
  assert.match(await page.locator("h1").innerText(), /Spaces beyond/);
  assert.equal(await page.locator("nav").isVisible(), width >= 900);
  assert.equal(await page.locator(".scroll-link").isVisible(), width >= 900);

  const overflow = await page
    .locator(
      "body, header, .hero-bar, .service button, form, .hero-copy, footer",
    )
    .evaluateAll((elements) =>
      elements
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .map((element) => element.className || element.tagName),
    );
  assert.deepEqual(overflow, [], `Переполнение при ширине ${width}px`);

  if (width === 1440 || width === 390) {
    await sharp(await page.screenshot())
      .resize(width === 1440 ? 900 : 350)
      .png()
      .toFile(`test${width}.png`);
  }
}

async function checkSlides(page) {
  const title = page.locator(".hero-bar [aria-live]");
  const previous = page.getByRole("button", { name: "Предыдущий слайд" });
  const next = page.getByRole("button", { name: "Следующий слайд" });
  assert.equal(await title.innerText(), "The Silent House");
  await previous.click();
  assert.equal(await title.innerText(), "Villa Noire");
  await next.click();
  await next.click();
  assert.equal(await title.innerText(), "Monolith Residence");
}

async function checkMenu(page) {
  await page.getByRole("button", { name: "Открыть меню" }).click();
  const menu = page.getByRole("dialog");
  await menu.getByRole("link", { name: "Философия" }).waitFor();
  await page.keyboard.press("Escape");
  await menu.waitFor({ state: "hidden" });
}

async function checkProjects(page) {
  const links = page.locator("#projects a");
  const urls = await links.evaluateAll((elements) =>
    elements.map((link) => link.href),
  );
  assert.equal(new Set(urls).size, 6);
  for (const url of urls) {
    const response = await page.request.get(url);
    assert.ok(response.ok(), url);
    const html = await response.text();
    assert.match(html, /Следующий проект/);
    assert.match(html, /Все проекты/);
    assert.match(html, /ru_RU/);
  }

  await page.locator("nav").getByRole("link", { name: "Проекты" }).click();
  await page.waitForFunction(
    () =>
      Math.abs(
        document.getElementById("projects").getBoundingClientRect().top,
      ) < 2,
  );
  await links.first().click();
  await page.waitForURL(urls[0]);
  const nextProject = page.getByRole("link", { name: /Следующий проект/ });
  assert.equal(
    await nextProject.getAttribute("href"),
    new URL(urls[1]).pathname,
  );
}

async function checkContact(page) {
  await openHome(page, "/#contact");
  const submit = page.getByRole("button", { name: "Проверить заявку" });
  await submit.click();
  await page.getByText("Проверьте выделенные поля.").waitFor();
  const validationMessages = await page
    .locator("input,select,textarea")
    .evaluateAll((fields) => fields.map((field) => field.validationMessage));
  assert.equal(validationMessages.length, 5);
  for (const message of validationMessages) assert.match(message, /[а-я]/i);

  await page.getByLabel("Имя").fill("Александра");
  await page.getByLabel("Электронная почта").fill("test@example.com");
  await page.getByLabel("Тип проекта").selectOption({ label: "Архитектура" });
  await page.getByLabel("Бюджет").selectOption({ label: "Обсудим позже" });
  await page.getByLabel("Сообщение").fill("Частный дом в лесу");

  await page.context().setOffline(true);
  await submit.click();
  await page.getByText(/Нет подключения/).waitFor();
  await page.context().setOffline(false);
  await submit.click();
  await page.getByText(/Заявка заполнена верно/).waitFor();
  assert.equal(await page.getByLabel("Имя").inputValue(), "");
}

async function checkServices(page) {
  const toggle = page.getByRole("button", { name: /Концепция пространства/ });
  const panelId = await toggle.getAttribute("aria-controls");
  const panel = page.locator(`#${panelId}`);
  await toggle.click();
  await panel.waitFor({ state: "visible" });
  await toggle.click();
  await panel.waitFor({ state: "hidden" });
}

async function checkViewport(browser, width) {
  const page = await browser.newPage({
    baseURL,
    viewport: { width, height: width === 1440 ? 900 : 820 },
    locale: "en-US",
    reducedMotion: width === 320 ? "reduce" : "no-preference",
  });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  try {
    await openHome(page);
    await checkLayout(page, width);
    await checkSlides(page);
    if (width < 900) await checkMenu(page);
    if (width === 1440) {
      await checkProjects(page);
      await checkContact(page);
      await checkServices(page);
    }
    assert.deepEqual(errors, []);
    console.log(`OK — ${width}px`);
  } finally {
    await page.close();
  }
}

async function main() {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of widths) await checkViewport(browser, width);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
