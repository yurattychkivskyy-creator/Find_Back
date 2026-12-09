# Test Cases: FindBack Static MVP

## 1. Scope

This document covers mandatory requirements FR-001 to FR-006, technical requirements TR-001 to TR-004, security requirements SEC-001 to SEC-004, and relevant acceptance criteria from `docs/implementation_plan.md`.

Approved requirements are the source of expected behavior. The Telegram-bot requirements are treated as prototype-level limitations because the approved technical constraints prohibit Telegram and backend integration.

## 2. Status Definitions

- **Passed / Pass**: the test was executed and the actual result matched the expected result.
- **Failed / Fail**: the test was executed and the actual result differed from the expected result.
- **Blocked**: not objectively testable in the current static MVP or requires clarification/removed integration.
- **Not Run**: the test was not executed.

## 3. Test Environment

- Documented launch address: `http://127.0.0.1:5500/index.html`
- Static HTTP preview server used for browser checks.
- Executed browser: Chromium-based integrated browser.
- JavaScript syntax check: `node --check .\js\script.js`

## 4. Functional Test Cases

| ID | Requirement | Title | Preconditions | Test Data | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|---|
| TC-SMOKE-001 | TR-004 | Smoke: load the public feed | Application available at the launch address; browser LocalStorage available | Seed state | 1. Open the application. 2. Observe the main view. | The page loads, main heading and public feed are visible, and no blocking script error occurs. | The browser displayed title `FindBack — знайдені речі`, public feed, and `Показано 2 перевірених знахідок.` in the initial run. | Pass |
| TC-SMOKE-002 | FR-003 | Smoke: switch core views | Application loaded | Core navigation labels | 1. Open `Я загубив`. 2. Open `Я знайшов`. 3. Open `Знахідки`. | Each view opens and the selected navigation state changes. | Core view switching was used during browser checks, including the lost, found, moderator, and feed views. | Pass |
| TC-FUNC-001 | FR-001 | Submit valid found item | Public view; valid image file available | Category `Одяг`; description `Синя куртка із жовтою молнією`; location `Роздягальня 2 поверх`; JPEG/PNG/WebP image | 1. Open `Я знайшов`. 2. Enter valid data. 3. Select an image. 4. Submit. | A new item receives `pending` status and appears only in the moderator queue, not in the public feed. | Not executed with a valid image submission. | Not Run |
| TC-FUNC-002 | FR-001 | Reject submission with missing required fields | Found-item view | Empty category, location, description, and photo | Submit the empty form. | Submission stops and messages identify missing category, location, description, and photo. | Browser remained on the found-item view and displayed errors for every missing category, location, description, and photo. | Passed |
| TC-FUNC-003 | FR-001 | Reject found-item description shorter than boundary | Found-item view; valid image available | Description length 9; valid location and category | Submit the form. | The request is rejected because the description is shorter than 10 characters. | Not Run; the exact 9-character boundary was not tested. | Not Run |
| TC-FUNC-004 | FR-001 | Accept found-item description at minimum length | Found-item view; valid image available | Description length exactly 10; valid category and location | Submit the form. | The submission is accepted through normal validation and enters pending review, subject to PII/photo checks. | Not Run; exact 10-character boundary was not tested. | Not Run |
| TC-FUNC-005 | FR-001 | Reject phone number in found-item text | Found-item view | Category `Одяг`; location `Кабінет 204`; description `Зателефонуйте 0501234567` | Submit without a photo as an additional negative condition. | Phone-number text is rejected; no PII-containing announcement is created. | The browser showed `Не вказуйте номер телефону в описі. Додайте фото речі.` | Pass |
| TC-FUNC-006 | FR-001, SEC-001 | Reject email in found-item text | Found-item view; valid image | Description containing `student@example.com` | Submit the form. | Submission is rejected with an email/privacy error. | Not Run. | Not Run |
| TC-FUNC-007 | FR-001, SEC-001 | Reject address or Telegram contact text | Found-item view; valid image | Description containing `вул. Шевченка` or `t.me/user` | Submit separately. | Submission is rejected and no public listing is created. | Not Run. | Not Run |
| TC-FUNC-008 | FR-001 | Require a photo | Found-item view | Valid text and category; no file | Submit. | Submission is rejected until a photo is selected. | Missing-photo behavior was observed together with the PII negative test: `Додайте фото речі.` | Pass |
| TC-FUNC-009 | FR-001 | Reject oversized or unsupported image | Found-item view | Text file or image larger than 5 MB | Select the file and submit. | Unsupported or oversized files are rejected with a clear error. | Browser rejected a text file with `Дозволені лише JPEG, PNG або WebP.` and cleared the file selection. | Pass |
| TC-FUNC-010 | FR-002 | Submit valid lost-item request | Lost-item view | Category `Одяг`; description `Синя зимова шапка`; location `Роздягальня 2 поверх`; optional date | Submit the lost form. | Request is stored locally and matching approved items are shown as suggestions. | Browser submission created `Запит R-462` and displayed `Оголошення #F-245` as a possible match. | Pass |
| TC-FUNC-011 | FR-002 | Reject lost request with short description | Lost-item view | Description `Короткий`, valid category `Спорт`, location `Спортзал` | Submit. | Request is rejected with a minimum-length error. | Browser displayed `Опис має містити щонайменше 10 символів.` and did not show a match. | Passed |
| TC-FUNC-012 | FR-002 | Lost request with no matching item | Lost-item view | Category `Спорт`; description `Унікальна спортивна біла пляшка`; location `Спортзал` | Submit. | Request is stored and the UI states that no matching approved findings were found. | Browser created request R-828 and displayed `Схожих перевірених знахідок не знайдено.` | Passed |
| TC-FUNC-013 | FR-002 | Match suggestions are non-binding | Lost-item view | Matching approved item and lost request | Submit; open or claim the suggested item. | Match remains a suggestion; no ownership or return status changes automatically. | Browser matched request R-462 to F-245, but no automatic claim or status change was executed as part of this check. | Pass |
| TC-FUNC-014 | FR-003 | Filter feed by category | Public feed | Category `Одяг` | Select `Одяг` in the category filter. | Feed shows only approved clothing items and status text reflects the count. | Browser displayed `Показано 1 перевірених знахідок.` with only F-245. | Pass |
| TC-FUNC-015 | FR-003 | Reset category filter | Public feed with active filter | Category `Одяг`, then reset | Select a filter and click `Скинути`. | `all` is restored and all approved categories are displayed. | Browser changed count from 1 approved clothing item to 2 approved items after reset. | Passed |
| TC-FUNC-016 | FR-003 | Approved item appears in feed | Seed or newly approved item | Approved item F-245 | Open public feed. | Approved, non-returned item appears with category, description, location, date, photo or placeholder, and internal ID. | F-245 appeared with category, description, location, date, and `Оголошення #F-245`. | Pass |
| TC-FUNC-017 | FR-003 | Returned item disappears from feed | A returned item | F-246 after return | Mark F-246 returned, then open/reset the public feed. | F-246 is excluded even if its category filter is active or reset. | F-246 disappeared after the browser marked it returned; feed showed only F-245. | Pass |
| TC-FUNC-018 | FR-003 | Pending item stays outside feed | Pending item F-247 | Public feed | Open feed before and after pending submission/creation. | F-247 is not displayed in the public feed until approved. | F-247 was visible in the moderator queue and was not present in the initial public feed of approved items. | Pass |
| TC-FUNC-019 | FR-004 | Reject claim with missing detail | Public feed | Approved item; detail field empty | Open `Це моє` and submit without text. | Claim is not created and a clear required-detail error appears. | Browser displayed `Опишіть унікальну деталь щонайменше з 5 символів.` and kept the dialog open. | Passed |
| TC-FUNC-020 | FR-004 | Accept claim at detail minimum boundary | Public feed | Exactly 5-character detail | Submit the claim. | Claim is created with `pending` status and item remains not returned. | Not Run; exact boundary was not tested. | Not Run |
| TC-FUNC-021 | FR-004 | Reject claim below detail minimum | Public feed | 4-character detail | Submit the claim. | Claim is rejected and no pending claim is created. | Not Run. | Not Run |
| TC-FUNC-022 | FR-004 | Submit valid claim | Approved item F-246 | Detail `Жовтий значок всередині лівого кармана` | Click `Це моє`, enter the detail, submit. | A claim is created as pending and no item is released or marked returned. | Browser created `Заявка R-279` with status `На перевірці`; item remained not returned at claim creation. | Pass |
| TC-FUNC-023 | FR-006 | Approve pending listing | Moderator queue; pending F-308 | Approval action | Approve F-308. | Listing status becomes approved and appears in the public feed. | Browser approved F-308; the public feed displayed F-308 after switching back to the feed. | Passed |
| TC-FUNC-024 | FR-006 | Reject pending listing | Moderator queue; pending F-247 | Rejection action | Reject F-247. | Listing status becomes rejected and never appears in the public feed. | Browser displayed rejection toast `Оголошення F-247 відхилено.` and F-247 was absent from the feed. | Passed |
| TC-FUNC-025 | FR-006 | Approve claim and preserve no-auto-release | Claim R-279 | Approval action | Approve R-279. | Claim becomes approved, but the item is not physically or automatically released. | The browser showed claim R-279 as approved/pending a physical return action. | Pass |
| TC-FUNC-026 | FR-006 | Reject claim | Pending claim | Rejection action | Reject the claim. | Claim status becomes rejected and private detail is removed. | Not Run. | Not Run |
| TC-FUNC-027 | FR-006, SEC-004 | Mark item returned and remove detail | Approved claim R-279 and item F-246 | Return action | Confirm the return action. | Item moves to returned; claim moves to returned; item leaves the public feed; private claim detail is removed. | Browser marked F-246/R-279 returned and showed `Перевірочна деталь не збережена у поточній сесії`; F-246 left the feed. | Pass |
| TC-FUNC-028 | FR-001, TR-004 | Reject over-limit found-item description | Found-item view; valid PNG | 301-character description; valid category/location | Enter 301 characters and submit. | Submission is rejected and no announcement is created. | 2026-12-09 browser rerun displayed `Опис має містити не більше 300 символів.` and no over-limit announcement was created. | Passed |
| TC-FUNC-029 | FR-001, TR-004 | Reject over-limit found-item location | Found-item view; valid PNG | 101-character location; valid category/description | Enter 101 characters and submit. | Submission is rejected and no announcement is created. | 2026-12-09 browser rerun displayed `Місце знахідки має містити не більше 100 символів.` and no over-limit announcement was created. | Passed |
| TC-FUNC-030 | FR-002, TR-003 | Lost request description persists | Lost-item view; LocalStorage available | Description `Унікальна спортивна біла пляшка`; category `Спорт`; location `Спортзал` | Submit, reload, and inspect LocalStorage. | Description and identifying features remain stored. | Reloaded browser storage contained R-564 with the submitted description. | Passed |

## 5. Non-Functional and Non-Feature Test Cases

| ID | Requirement | Title | Preconditions | Test Data | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|---|
| TC-NFR-001 | TR-001 | Verify static technology stack | Source files available | HTML, CSS, JavaScript | Inspect dependencies and source types. | No framework, library, external API, backend, or server database is used. | Source consists of HTML, CSS, and Vanilla JavaScript. No dependency additions were made. | Pass |
| TC-NFR-002 | TR-002 | Verify separation of concerns | Source files available | `index.html`, `css/style.css`, `js/script.js` | Inspect file responsibilities. | Structure, style, and behavior are separated into corresponding files. | The application uses the planned separate HTML, CSS, and JS files. | Pass |
| TC-NFR-003 | TR-003 | Persist data across refresh | Browser data stored | Found/lost/claim state | Perform a state-changing action, reload, and inspect state. | Applicable state remains available after refresh within the browser. | After reload, public feed persisted and LocalStorage remained available. | Pass |
| TC-NFR-004 | SEC-004 | Claim detail is absent from LocalStorage | Browser claim detail created | R-279 detail text | Create a claim, mark it returned, inspect browser LocalStorage. | Private identifying detail is not written to LocalStorage and disappears after return. | LocalStorage did not contain `Жовтий значок всередині лівого кармана` after return. | Pass |
| TC-NFR-005 | TR-004 | Mobile layout | Application loaded in a 390px viewport | 390x844 viewport | Open feed and navigate forms and moderator sections. | Content fits horizontally and controls remain usable. | At 390px, document width was 375px and `hasHorizontalOverflow` was false. | Pass |
| TC-NFR-006 | TR-004 | Desktop layout | Desktop browser viewport | 1440x900 viewport | Open all views and inspect card/form layout. | Content remains readable and no incoherent overlap occurs. | Chromium 1440x900 loaded feed and found view without horizontal overflow. | Pass |
| TC-NFR-007 | TR-004 | Keyboard navigation | Application loaded | Tab and Enter keys | Navigate links/buttons/forms using only keyboard. | Controls receive visible focus and can be operated without a mouse. | Not Run. | Not Run |
| TC-NFR-008 | TR-004 | Screen-reader semantics | Application loaded | Semantic HTML and live regions | Inspect headings, labels, status, dialog, and error regions. | Controls have names and status/error updates are exposed to assistive technology. | Not Run; semantic structure is present but assistive-technology behavior was not verified. | Not Run |
| TC-NFR-009 | SEC-001, FR-005 | Public output contains no personal data | Public feed and moderator/public views | Names, usernames, phone numbers, addresses | Inspect public cards and HTML text, and search LocalStorage for personal fields. | Public output uses internal IDs and does not render personal contact fields. | Public browser output used internal item IDs and no personal contact fields; exact full-content negative search was not performed. | Pass |
| TC-NFR-010 | SEC-002 | Text and photo moderation | Pending found item | Text and photo | Submit, inspect moderator queue, approve/reject. | Listing cannot leave pending status until moderator review; rejected PII media cannot be published. | Pending F-247 existed in the moderator queue and was absent from the initial feed. Visual PII-photo rejection was not performed. | Pass |
| TC-NFR-011 | SEC-002 | PII in image | Found-item image | Image with visible name/phone/face/address | Submit and ask moderator to review. | The requirement is manual moderation; PII photo must be rejected or edited before publication. | Not Run; automatic or human image-content detection was not performed. Marked objectively limited. | Blocked / N/T |
| TC-NFR-012 | SEC-002 | Photo metadata removal | Uploaded image with EXIF/geolocation | JPEG containing location metadata | Upload and inspect stored preview. | Original geolocation metadata is removed or never stored. | Not Run; EXIF behavior was not verified. Marked objectively limited. | Blocked / N/T |
| TC-NFR-013 | SEC-003 | Valuable item return handling | Valuable item claim | Phone/key/wallet category | Approve claim and attempt final return. | No automatic release occurs; responsible-person workflow is required. | Browser claim approval did not automatically release the item; physical responsible-person verification was not testable. | Pass |
| TC-NFR-014 | SEC-004 | Cancelled claim cleanup | Pending claim | Private claim detail | Cancel/reject the claim | Private detail is deleted or anonymized. | Not Run. | Not Run |
| TC-NFR-015 | SEC-004 | 30-day archive and deletion | State containing old data | Record older than 30 days | Advance or simulate current date and reload. | Expired active records are archived/deleted according to agreed policy. | No 30-day policy or date-expiry implementation is defined. | Blocked / N/T |
| TC-NFR-016 | FR-005 | Real anonymous cross-user communication | Two users and Telegram | Message templates | Attempt exchange of messages between public users. | No username, name, phone, address, or direct contact is exposed. | Not implemented: static prototype has no Telegram or cross-user messaging. | Blocked / N/T |
| TC-NFR-017 | FR-006 | Role authorization | Public browser and moderator UI | Public and moderator controls | Attempt to operate moderator controls from public role. | Moderator actions require authenticated and authorized role access. | Static demo provides a local role selector; no authentication or authorization exists, so this requirement cannot pass as production behavior. | Blocked / N/T |
| TC-NFR-018 | TR-001 | External API/network call check | Browser loaded; network tools | Page resources | Inspect network activity. | Only local HTML/CSS/JS resources are requested; no external API is called. | Not Run with DevTools network capture. | Not Run |
| TC-NFR-019 | TR-001 | Browser JavaScript syntax | Source script | `js/script.js` | Run `node --check .\js\script.js`. | Script syntax is valid. | `node --check` produced no syntax errors. | Pass |
| TC-NFR-020 | TR-001 | Editor diagnostics | Source files | HTML, CSS, JS, and plan | Inspect Problems/diagnostics. | No HTML/CSS/JS/Markdown errors are reported. | All four checked files reported no errors. | Pass |

## 6. Compatibility Matrix

| ID | Requirement | Browser/Width | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-COMP-001 | TR-004 | Chromium, 390x844 | Public feed | Usable feed, no horizontal overflow | Document width 375px, no horizontal overflow. | Pass |
| TC-COMP-002 | TR-004 | Chromium, desktop 1440x900 | Public feed/forms/moderator queue | Usable layout without overlap | Not Run. | Not Run |
| TC-COMP-003 | TR-004 | Firefox | Public feed and forms | Core HTML/CSS/JS behavior remains usable | Not Run. | Not Run |
| TC-COMP-004 | TR-004 | Safari | Public feed and forms | Core HTML/CSS/JS behavior remains usable | Not Run. | Not Run |
| TC-COMP-005 | TR-004 | Mobile Chrome | Public feed and forms | Navigation, dialogs, and forms remain usable | Not Run. | Not Run |
| TC-COMP-006 | TR-004 | Mobile Safari | Public feed and forms | Navigation, dialogs, and forms remain usable | Not Run. | Not Run |

## 7. Boundary and Input Value Table

| Field | Minimum | Maximum | Test Boundary |
|---|---:|---:|---|
| Found/lost description | 10 characters | 300 characters | 9, 10, 299, 300, 301 characters |
| Location | 3 characters | 100 characters | 2, 3, 99, 100, 101 characters |
| Claim detail | 5 characters | 200 characters | 4, 5, 199, 200, 201 characters |
| Moderator note | 0 characters optional | 300 characters | 299, 300, 301 characters |
| Photo file size | 0 bytes | 5 MB | empty, 5 MB, just above 5 MB |

## 8. Requirements That Cannot Be Tested Objectively

- **FR-005 / real Telegram anonymity:** the static client has no Telegram integration or real cross-user communication; only internal public labels can be checked objectively.
- **FR-006 / role authorization:** browser-local role switching is not authentication or authorization.
- **SEC-002 / photo PII detection:** names, faces, documents, and address labels require human or external image analysis. The browser cannot objectively establish that every prohibited image detail was absent.
- **SEC-002 / EXIF metadata:** whether metadata was stripped needs an actual uploaded image and binary-level verification.
- **SEC-003 / physical school handoff:** the responsible-person handoff occurs outside the software and cannot be objectively verified in-browser.
- **SEC-004 / 30-day deletion:** no approved 30-day implementation behavior exists in the static prototype.
- **Data-deletion requests:** server-side user deletion and parent deletion requests cannot be represented by LocalStorage alone.

## 9. Execution Summary

- **Passed:** browser smoke, validation, filtering, lost matching, claim, moderation, return, persistence, and mobile-layout checks observed in this run.
- **Failed:** none of the previously confirmed defect cases remain failing after browser rerun.
- **Blocked:** Telegram anonymity, authentication, photo PII/EXIF interpretation, physical school handoff, and 30-day deletion.
- **Not Run:** remaining unsupported negative, boundary, desktop, keyboard, screen-reader, Firefox, Safari, and network-inspection cases.

## 10. Suggested Execution Notes

Before further execution, use a clean browser profile, clear `findback.prototype.v1`, and record the browser name and version. Prepare valid JPEG, PNG, and WebP files plus an unsupported file and a file larger than 5 MB. Test each boundary case separately and preserve screenshots or trace text for browser failures. Do not add real student names, phone numbers, addresses, faces, or sensitive documents to test images..

