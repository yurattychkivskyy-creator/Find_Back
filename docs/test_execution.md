# Test Execution Report

## Environment

- Date: 2026-12-07
- Application: FindBack static MVP
- Launch address: `http://127.0.0.1:5500/index.html`
- Browser: Chromium-based integrated browser
- Storage: Browser LocalStorage
- Static server: Python `http.server`
- JavaScript syntax check: `node --check .\js\script.js`

## Executed Scope

The browser-supported functional and static checks from `docs/test_cases.md` were executed. Unsupported Telegram, authentication, image-analysis, EXIF, physical handoff, and cross-browser checks were not represented as executed tests.

## Results

| Result | Examples |
|---|---|
| Passed | Initial load, navigation, missing-field validation, short lost description, no-match result, category filter/reset, pending feed exclusion, missing claim detail, moderation approval/rejection, return cleanup, LocalStorage refresh, mobile no-overflow, fixed defect reruns |
| Failed (before fix) | Over-limit found description, over-limit found location, lost-request description omission |
| Blocked | Telegram communication, role authorization, PII image interpretation, EXIF metadata, physical handoff, 30-day deletion, cross-user anonymity |
| Not Run | Email/address validation, image boundaries, desktop/Firefox/Safari, keyboard, screen reader, network capture, remaining negative cases |

## Passed Evidence

- The initial public feed loaded and displayed two approved seed records.
- Core navigation opened feed, lost-request, found-item, and moderator views.
- An empty found-item submission remained on the form and reported missing category, location, description, and photo.
- A lost request with a 9-character description was rejected.
- A lost request with no matching item displayed `Схожих перевірених знахідок не знайдено`.
- Category `Одяг` filtering showed one item; resetting showed two approved items.
- An empty claim detail showed a required-detail error.
- R-279 was submitted as pending and later approved without automatic return.
- F-246/R-279 reached `returned`, left the public feed, and the private claim detail was absent from LocalStorage.
- F-308 was approved into the public feed and F-247 was rejected and excluded.
- Reload retained the public seed state and LocalStorage remained available.
- A 390x844 Chromium viewport had a 375px document width and no horizontal overflow.
- JavaScript syntax and editor diagnostics reported no errors.

## Original Failed Evidence

- `BUG-001`: a 301-character description and 101-character location were accepted and created F-308.
- `BUG-002`: request R-828 was stored without its description field after LocalStorage serialization/reload.

## Fix Rerun Evidence

- `BUG-001`: direct 301-character and 101-character values were rejected with both maximum-length errors and no success toast or new item.
- `BUG-001` boundary regression: direct 300-character description and 100-character location values were accepted and created F-286 pending review.
- `BUG-002`: request R-564 was reloaded with `description: "Унікальна спортивна біла пляшка"` present in LocalStorage.

## Blocked or Not Run

The following were not executed or were not objectively available:

- Real Telegram bot communication.
- Secure moderator authentication and authorization.
- Automated and human image PII assessment.
- EXIF metadata verification on a real uploaded JPEG.
- Physical responsible-person handoff.
- 30-day expiry and server-side deletion behavior.
- Several desktop/browser/assistive-technology combinations.
- Remaining boundary, unsupported-image, email/address PII, and network-inspection cases.

## Додаткова верифікація 2026-12-09

- Chromium перевірено при ширині 390px: горизонтального переповнення немає.
- Chromium перевірено при ширині 1440px: desktop layout завантажується без горизонтального переповнення.
- Перевірено порожні found/lost форми та короткі lost-описи.
- Перевірено локальні збіги для lost-запиту категорії `Одяг`.
- Перевірено пряме перевищення межі found-location (101 символ) та description (301 символ) — створення оголошення не відбулося.
- Перевірено відхилення текстового файлу замість фото з повідомленням про дозволені формати.
- Перевірено claim-detail довжиною 201 символ — заявка не створюється.
- Перевірено повний claim workflow: pending → approved → returned; річ залишає public feed, а перевірочна деталь не збережена в LocalStorage.

Application source was modified for the two confirmed defect fixes and for additional input-boundary, photo-preview and accessibility safeguards. No unrelated feature behavior was intentionally added.
