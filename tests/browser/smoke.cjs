const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const base = 'http://127.0.0.1:8000';
    await page.goto(base + '/dashboard');
    await page.waitForURL('**/login');
    await page.locator('input[name="email"]').fill(process.env.SMOKE_EMAIL);
    await page.locator('input[name="password"]').fill(process.env.SMOKE_PASSWORD);
    await page.locator('form').filter({ has: page.locator('input[name="password"]') }).locator('button[type="submit"]').click();
    await page.waitForURL('**/branches/select');
    await page.locator('input[name="branch_id"]').first().check();
    await page.locator('form').filter({ has: page.locator('input[name="branch_id"]') }).locator('button[type="submit"]').click();
    await page.waitForURL('**/dashboard');
    const dashboard = await page.reload();
    assert.equal(dashboard.status(), 200);
    await page.locator('body').waitFor({ state: 'visible' });
    const guest = await browser.newPage();
    await guest.goto(base + '/dashboard');
    await guest.waitForURL('**/login');
    await guest.close();
    console.log('Browser smoke passed: guest redirect, valid login, branch selection, authenticated dashboard, independent guest session.');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
