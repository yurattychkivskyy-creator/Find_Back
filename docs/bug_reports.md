# Bug Reports

## BUG-001: Found-item maximum lengths are not enforced

- **Related requirement:** FR-001, TR-004
- **Related test cases:** TC-FUNC-028, TC-FUNC-029
- **Environment:** Chromium-based integrated browser, `http://127.0.0.1:5500/index.html`
- **Preconditions:** Public application loaded; the found-item form is open; a valid PNG file can be attached.
- **Severity:** Medium
- **Priority:** Medium
- **Status:** Fixed - Verified by browser rerun

### Reproduction Steps

1. Open `Я знайшов`.
2. Select category `Одяг`.
3. Enter a location containing 101 `Z` characters.
4. Enter a description containing 301 `D` characters.
5. Attach a valid 1x1 PNG through the browser.
6. Submit the form.

### Expected Result

The application rejects the over-limit location and description and reports their configured maximum lengths. It must not create a public or pending listing with values beyond `100` and `300` characters.

### Actual Result

The form submitted successfully. Announcement `F-308` was created with a 301-character description and a 101-character location and moved to the moderator queue.

### Evidence

Original browser response: `Оголошення F-308 відправлено на перевірку модератора.` The moderator queue displayed the full over-limit description and location.

### Fix Verification

With cache-busted browser reload, direct 301-character description and 101-character location values were submitted. The form displayed `Місце знахідки має містити не більше 100 символів. Опис має містити не більше 300 символів.`, displayed no success toast, and created no new announcement.

---

## BUG-002: Lost-item descriptions are omitted after LocalStorage persistence

- **Related requirement:** FR-002, TR-003
- **Related test cases:** TC-FUNC-030
- **Environment:** Chromium-based integrated browser, `http://127.0.0.1:5500/index.html`
- **Preconditions:** A browser profile with LocalStorage available.
- **Severity:** Medium
- **Priority:** Medium
- **Status:** Fixed - Verified by browser rerun

### Reproduction Steps

1. Open `Я загубив`.
2. Select category `Спорт`.
3. Enter a unique description, for example `Унікальна спортивна біла пляшка`.
4. Enter location `Спортзал`.
5. Submit the request.
6. Reload the page.
7. Inspect `findback.prototype.v1` in LocalStorage.

### Expected Result

The stored lost-item request preserves its description and identifying features, category, location, date, status, and creation data.

### Actual Result

After submission and reload, LocalStorage contained the request ID, category, location, date, status, and creation timestamp, but the `description` field was absent.

### Evidence

Persisted request sample:

```json
{"id":"R-828","category":"Спорт","location":"Спортзал","date":"","status":"active","createdAt":"2026-12-07T18:10:39.334Z"}
```

Original persisted request omitted the description field.

### Fix Verification

A lost request with description `Унікальна спортивна біла пляшка` was submitted, then the page was reloaded. LocalStorage contained request R-564 with `description: "Унікальна спортивна біла пляшка"` and the browser returned `hasDescription: true`.

---

## Defect Summary

- 2 confirmed defects.
- 2 defects fixed and verified in the browser.
- No additional defect remained confirmed in this rerun.
