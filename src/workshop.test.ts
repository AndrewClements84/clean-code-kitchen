import { describe, expect, it } from 'vitest';
import { lessons } from './lessons';
import { allPassed, runRecipeChecks } from './workshop';

describe('the five lesson workshops', () => {
  for (const lesson of lessons) {
    it(`${lesson.title}: accepts the contract-preserving refactor`, () => {
      const results = runRecipeChecks(lesson.id, lesson.correctChoice);
      expect(results.length).toBeGreaterThanOrEqual(3);
      expect(allPassed(results)).toBe(true);
    });
    for (let choice = 0; choice < lesson.choices.length; choice++) {
      if (choice !== lesson.correctChoice)
        it(`${lesson.title}: rejects flawed alternative ${choice + 1}`, () => {
          expect(allPassed(runRecipeChecks(lesson.id, choice))).toBe(false);
        });
    }
  }
  it('does not accept an empty result set as success', () => expect(allPassed([])).toBe(false));
  it('Liskov checks include zero, the discount boundary, and a small order', () => {
    const checks = runRecipeChecks('l', 0);
    expect(checks.some((check) => check.name.includes('£0.00'))).toBe(true);
    expect(checks.some((check) => check.name.includes('£5.00'))).toBe(true);
    expect(checks.some((check) => check.name.includes('£2.00'))).toBe(true);
  });
});
