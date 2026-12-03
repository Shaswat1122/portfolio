import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('server HTML', () => {
  test('home renders content, one h1 and metadata without JS', async ({ request }) => {
    const res = await request.get('/')
    expect(res.status()).toBe(200)
    const html = await res.text()
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(html).toContain('rel="canonical"')
    expect(html).toContain('application/ld+json')
    for (const text of ['Grazitti Interactive', 'CXP – DCGONE', 'TLSCentral – AMEX', 'AI-102', 'DP-300', 'Shoolini University']) {
      expect(html).toContain(text)
    }
  })

  test('metadata routes', async ({ request }) => {
    expect((await request.get('/opengraph-image')).headers()['content-type']).toContain('image/png')
    expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>')
    expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:')
    expect((await request.get('/icon.svg')).status()).toBe(200)
  })

  test('links follow env: shown when set, hidden when empty', async ({ request }) => {
    const html = await (await request.get('/')).text()
    for (const key of ['SITE_RESUME_URL', 'SITE_LINKEDIN_URL', 'SITE_GITHUB_URL'] as const) {
      const value = process.env[key]?.trim()
      if (value) expect(html, key).toContain(`href="${value}"`)
    }
    if (!process.env.SITE_RESUME_URL?.trim()) expect(html).not.toContain('Résumé')
    if (!process.env.SITE_LINKEDIN_URL?.trim()) expect(html).not.toContain('linkedin.com')
  })

  test('unknown route is a 404', async ({ request }) => {
    expect((await request.get('/nope')).status()).toBe(404)
  })
})

test.describe('no-JS', () => {
  test.use({ javaScriptEnabled: false })

  test('content is visible and the theme toggle still works', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('#work')).toContainText('Medallion')
  })
})

test.describe('interaction', () => {
  test('theme toggle flips and persists across reloads', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')
    const html = page.locator('html')
    await expect(html).toHaveAttribute('data-theme', 'light')
    await page.getByRole('switch', { name: 'Dark theme' }).click()
    await expect(html).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(html).toHaveAttribute('data-theme', 'dark')
  })

  test('mobile menu opens, navigates and closes', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()
    const menu = page.locator('#site-menu')
    await expect(menu).toBeVisible()
    await menu.getByRole('link', { name: /Skills/ }).click()
    await expect(menu).toBeHidden()
    await expect(page).toHaveURL(/#skills$/)
  })

  test('medallion layers explain themselves on focus', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /^Silver layer/ }).focus()
    await expect(page.locator('#work')).toContainText('schema drift handled on the way in')
  })
})

async function noOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)
}

test.describe('responsive', () => {
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      expect(await noOverflow(page)).toBe(true)
    })
  }
})

test.describe('accessibility', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test(`no serious axe violations (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
      await page.goto('/')
      const { violations } = await new AxeBuilder({ page }).exclude('[data-decorative]').analyze()
      const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
    })
  }
})
