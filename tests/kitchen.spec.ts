import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { lessons } from '../src/lessons';

test('all five recipes can be completed and progress survives a reload', async ({ page }) => {
  await page.goto('/');
  for (const lesson of lessons) {
    await page.goto(`/#lesson/${lesson.id}`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(lesson.title);
    await page
      .getByRole('button', {
        name: lesson.predictionOptions[lesson.predictionAnswer],
        exact: false,
      })
      .click();
    await expect(page.getByText('Exactly.', { exact: false })).toBeVisible();
    await page.getByRole('button', { name: 'Let’s refactor' }).click();
    const wrong = (lesson.correctChoice + 1) % 3;
    await page
      .getByRole('radio', {
        name: new RegExp(lesson.choices[wrong].title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
      })
      .check();
    await page.getByRole('button', { name: 'Run recipe checks' }).click();
    await expect(page.getByRole('button', { name: 'Ready to plate up' })).toBeDisabled();
    await page
      .getByRole('radio', {
        name: new RegExp(
          lesson.choices[lesson.correctChoice].title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        ),
      })
      .check();
    await page.getByRole('button', { name: 'Run recipe checks' }).click();
    await expect(page.getByText('That’s a well-balanced recipe.')).toBeVisible();
    await page.getByRole('button', { name: 'Ready to plate up' }).click();
    await page
      .getByRole('radio', { name: lesson.quizOptions[(lesson.quizAnswer + 1) % 3], exact: true })
      .check();
    await page.getByRole('button', { name: 'Check my understanding' }).click();
    await expect(page.getByText('Not quite yet.', { exact: false })).toBeVisible();
    await page
      .getByRole('radio', { name: lesson.quizOptions[lesson.quizAnswer], exact: true })
      .check();
    await page.getByRole('button', { name: 'Check my understanding' }).click();
    await expect(
      page.getByText(`Recipe ${lessons.indexOf(lesson) + 1} is plated up!`),
    ).toBeVisible();
  }
  await page.goto('/#home');
  await expect(page.getByText('Order up, chef!')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Order up, chef!')).toBeVisible();
});

test('quiz completion is gated by passing the workshop', async ({ page }) => {
  await page.goto('/#lesson/s');
  await page.getByRole('button', { name: '3 Plate it up' }).click();
  await page.getByRole('radio').first().check();
  await expect(page.getByRole('button', { name: 'Check my understanding' })).toBeDisabled();
});

test('theme follows browser changes and manual overrides persist', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByLabel('Colour theme').selectOption('dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByLabel('Colour theme').selectOption('light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByLabel('Colour theme').selectOption('system');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('notes render untrusted text safely, persist, export, and clear with confirmation', async ({
  page,
}) => {
  await page.goto('/#notes');
  const note = '<img src=x onerror=alert(1)> Remember the contract.';
  await page.getByLabel('What’s cooking in your code?').fill(note);
  await page.reload();
  await expect(page.getByLabel('What’s cooking in your code?')).toHaveValue(note);
  await expect(page.locator('.notebook img')).toHaveCount(0);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export notes' }).click();
  expect((await download).suggestedFilename()).toBe('clean-code-kitchen-notes.txt');
  await page.getByRole('button', { name: 'Clear notes', exact: true }).click();
  await expect(page.getByLabel('What’s cooking in your code?')).toHaveValue(note);
  await page.getByRole('button', { name: 'Yes, clear notes' }).click();
  await expect(page.getByLabel('What’s cooking in your code?')).toHaveValue('');
});

test('settings are keyboard usable and preferences survive a reload', async ({
  page,
}, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
  await page.getByRole('button', { name: 'Make yourself comfortable' }).click();
  await page.getByLabel('Larger text').check();
  await page.getByLabel('Reduce motion', { exact: false }).check();
  await expect(page.locator('html')).toHaveAttribute('data-large-text', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-reduce-motion', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Make yourself comfortable' })).toBeFocused();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-large-text', 'true');
});

test('light and dark pages pass automated WCAG A/AA checks without horizontal overflow', async ({
  page,
}) => {
  for (const theme of ['light', 'dark']) {
    for (const path of ['/', '/#lesson/l', '/#recipes', '/#notes']) {
      await page.goto(path);
      await page.getByLabel('Colour theme').selectOption(theme);
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(result.violations, `${theme} ${path}`).toEqual([]);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `${theme} ${path} overflow`).toBe(false);
    }
  }
});

test('skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('workshop, quiz, and accessibility settings pass automated checks', async ({
  page,
}, testInfo) => {
  await page.goto('/#lesson/l');
  for (const theme of ['light', 'dark']) {
    await page.getByLabel('Colour theme').selectOption(theme);
    await page.getByRole('button', { name: /Refactor the recipe/ }).click();
    await page.getByRole('radio', { name: /Clamp the final price/ }).check();
    await page.getByRole('button', { name: 'Run recipe checks' }).click();
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze()
      ).violations,
    ).toEqual([]);
    await page.getByRole('button', { name: '3 Plate it up' }).click();
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze()
      ).violations,
    ).toEqual([]);
  }
  if (testInfo.project.name === 'mobile')
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
  await page.getByRole('button', { name: 'Make yourself comfortable' }).click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
});

test('mobile navigation hides unused links and contains keyboard focus', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile drawer behaviour');
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Recipe book', exact: true })).not.toBeVisible();
  const trigger = page.getByRole('button', { name: 'Open navigation', exact: true });
  await trigger.click();
  await expect(
    page
      .getByRole('complementary', { name: 'Learning kitchen navigation' })
      .getByRole('link', { name: 'clean code kitchen.' }),
  ).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Make yourself comfortable' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(
    page
      .getByRole('complementary', { name: 'Learning kitchen navigation' })
      .getByRole('link', { name: 'clean code kitchen.' }),
  ).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(page.getByRole('link', { name: 'Recipe book', exact: true })).not.toBeVisible();
});

test('the before and after preview changes code and explains the refactor', async ({ page }) => {
  await page.goto('/');
  const preview = page.getByRole('region', { name: 'Interactive refactoring preview' });
  await expect(preview.getByRole('button', { name: 'Before', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await preview.getByRole('button', { name: 'After', exact: true }).click();
  await expect(preview.getByRole('button', { name: 'After', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(preview.getByRole('heading')).toContainText('A little separation.');
  await expect(preview.locator('pre')).toContainText('formatReceipt(total)');
  await preview.getByRole('button', { name: 'Before', exact: true }).click();
  await expect(preview.locator('pre')).toContainText('class PizzaShop');
});

test('reported desktop width and responsive breakpoints fit with larger text', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Desktop resizing covers all breakpoints');
  await page.addInitScript(() => {
    localStorage.setItem('cck.preferences.v1', JSON.stringify({ theme: 'dark', largeText: true }));
  });
  for (const width of [360, 390, 580, 760, 761, 891, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      'overflow at ' + width + 'px with larger text',
    ).toBe(false);
  }
});
