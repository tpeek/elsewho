# Accessibility plan

Aim for WCAG 2.2 Level AA. Automated tests cover only part of the review.

## Automated evidence

`npm run test:a11y` opens every kind of page in `tests/pages.ts` at 320 and 1280 pixels,
in light and dark, and runs axe with its WCAG 2.2 AA rules. It also opens the speed menu,
the phone's More menu and a page in the past, checks that nothing is wider than the
screen, and repeats that in forced colors. The browser tests check in three engines that
each page has one main heading and that the first stop of the keyboard can be seen. The
report on GitHub holds the JSON results of each state for seven days.

## Known gaps

- Text sizes are set in pixels, so a larger default text size in the browser changes
  nothing. Page zoom works.
- Nobody has gone through the site with a screen reader yet.

## Manual review for each page and interaction

- [ ] Check reading order, landmarks, headings, labels and text alternatives with
      VoiceOver in Safari or another screen reader. Confirm that live posts and state
      changes are announced without interrupting.
- [ ] Navigate in both directions with the keyboard. Verify visible focus, logical order
      and no traps.
- [ ] Check contrast, forced colors, reduced motion and controls for moving content.
- [ ] Check zoom at 200% and 400%, text spacing, touch targets and both phone orientations.
- [ ] Review the remaining WCAG criteria that apply and document gaps.

## Review log

For each review, record date, commit, page and state, browser and assistive technology,
criterion, steps, expected and actual behavior, and follow-up issue.
