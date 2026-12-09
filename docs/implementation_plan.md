# Implementation Plan: FindBack Static MVP

## 1. Product Goal

Create a client-side prototype that demonstrates the FindBack lost-and-found workflow for a school: users can report found items, report lost items, browse approved findings, submit ownership claims, and moderators can review submissions and return items.

This plan applies the repository's HTML5/CSS3/Vanilla JavaScript constraint. It does not implement a Telegram bot, server, database, Telegram API, or real cross-user messaging.

## 2. Target Users

- School students reporting or searching for lost items.
- Parents reporting losses on behalf of children.
- Teachers and school staff reporting findings.
- Moderators approving listings and processing claims.

## 3. Mandatory Requirements

| ID | Requirement | Source |
|---|---|---|
| FR-001 | Allow users to add a found-item announcement with category, description, location, photo, and moderator note; descriptions must not be too short or contain personal data; photo is required; new listings enter moderator review. | `docs/requirements.md` |
| FR-002 | Allow users to create a lost-item request with category, description and identifying features, approximate school location, and optionally display possible matches. | `docs/requirements.md` |
| FR-003 | Show approved findings as cards with photo, description, location, and date; support category filtering; hide returned items. | `docs/requirements.md` |
| FR-004 | Provide an ownership claim action that asks for a private identifying detail and does not release the item automatically. | `docs/requirements.md` |
| FR-005 | Keep public presentation anonymous; use internal user/listing IDs instead of names, usernames, phone numbers, or addresses. | `docs/requirements.md` |
| FR-006 | Let a moderator approve, reject, or mark an item returned; unapproved listings must remain outside the public feed. | `docs/requirements.md` |
| TR-001 | Use HTML5, CSS3, and Vanilla JavaScript only. | `docs/requirements.md` |
| TR-002 | Keep structure, presentation, and application logic in separate files. | `docs/requirements.md` |
| TR-003 | Use LocalStorage for local persistence where needed. | `docs/requirements.md` |
| TR-004 | Produce a responsive interface with semantic HTML and clear, descriptive JavaScript functions. | `docs/requirements.md` |
| SEC-001 | Do not collect or display names, phone numbers, addresses, usernames, or dates of birth. | `docs/requirements.md`, `docs/05_security.md.md` |
| SEC-002 | Require manual moderation of text and photos before listing publication. | `docs/requirements.md`, `docs/05_security.md.md` |
| SEC-003 | For valuable items, require responsible-person handling and prohibit automatic release. | `docs/05_security.md.md` |
| SEC-004 | Delete or anonymize personal claim details when a case is returned or cancelled. | `docs/README.md`, `docs/05_security.md.md` |

## 4. Acceptance Criteria

- A found-item form cannot be submitted unless category, description, location, and a photo are present.
- A short description or text containing a phone number, email address, street address, or full name is rejected or highlighted for correction. Exact name/address detection rules must be agreed before implementation.
- A submitted found item initially has status `pending` and is visible only in the moderator queue.
- Moderation can approve or reject a pending item. Approved items appear in the public feed; rejected items do not.
- The public feed excludes rejected and returned items and includes only `approved` items.
- A category filter limits the feed by category and has a working reset option.
- A lost-item form stores the request locally and shows locally matched approved findings as suggestions.
- A match is only a suggestion; no match is accepted automatically.
- Claiming an item requires a private identifying detail and creates a pending claim instead of changing the item's status to returned.
- Public cards and public claims display internal IDs such as `F-245` or `R-091`, never personal contact fields.
- A moderator can mark an approved claim approved, rejected, or set the item to `returned`.
- Data survives browser refresh through LocalStorage.
- The interface has usable layouts at phone and desktop widths and supports keyboard navigation.

## 5. Technical Constraints

- Allowed: HTML5, CSS3, Vanilla JavaScript, browser APIs, and LocalStorage.
- Forbidden: React, Angular, Vue, Bootstrap, Tailwind, Node.js backend code, server databases, third-party libraries, external APIs, and Telegram Bot API integration.
- Proposed structure:

```text
index.html
css/
  style.css
js/
  script.js
assets/
  .gitkeep
  /sample-items/
    optional locally supplied demo images
docs/
  implementation_plan.md
```

Keep one application script for the small MVP or add narrowly named modules only if browser module support and LocalStorage behavior remain simple. Do not introduce a build system.

## 6. Proposed Application Structure

### `index.html`

- Semantic header and navigation.
- Views for the found-item feed, create-found form, create-lost form, claims, and moderator queue.
- Accessible dialogs or sections for claim submission and moderation actions.
- Empty, success, validation, and not-found states.

### `css/style.css`

- Responsive layout for mobile and desktop.
- Consistent form, card, filter, status, and button styles.
- Accessible focus states and sufficient text contrast.
- No framework or external font dependency.

### `js/script.js`

- LocalStorage load/save functions.
- Data model initialization and unique internal ID generation.
- Found-item and lost-item form validation.
- Personal-data validation and moderation helpers.
- Feed rendering and category filtering.
- Lost-item to found-item local matching.
- Claim creation and claim moderation.
- Status transitions and returned-item cleanup.
- Event handlers and view routing.

## 7. Proposed Data Model

Use LocalStorage for demo records only. Suggested keys:

- `findback.items`
- `findback.requests`
- `findback.claims`
- `findback.settings`

Each found item should include an internal ID, category, description, location, date, image reference or browser image data, status, moderation note, and creation timestamp. Lost requests should include an internal ID, category, description, features, location, date, status, and creation timestamp. Claims should include an internal ID, item ID, private detail, status, and creation timestamp.

Photo handling remains a usability and security risk: storing full-resolution uploads in LocalStorage can exceed browser quotas and LocalStorage is not private storage. The implementation should use small resized previews generated locally if browser APIs support it. Persistent original image files are outside the static prototype scope unless the storage decision is revised.

## 8. Implementation Steps

1. Create the semantic HTML shell and all required MVP view sections.
2. Add responsive CSS, navigation, forms, cards, status labels, and accessible states.
3. Implement LocalStorage initialization and versioned demo data.
4. Implement found-item submission and validation for FR-001.
5. Implement lost-item submission and simple category/keyword match suggestions for FR-002.
6. Implement the approved public feed and category filtering for FR-003.
7. Implement claim submission and pending-claim handling for FR-004.
8. Implement the moderator queue, approve/reject actions, and status transitions for FR-006.
9. Add anonymous public identifiers and remove personal fields from public rendering for FR-005 and SEC-001.
10. Implement returned/cancelled cleanup behavior for SEC-004.
11. Verify empty, success, validation, moderation, claim, and privacy states across desktop and mobile widths.
12. Add a short README-level run instruction only if the implementation phase is approved.

## 9. Verification Plan

| Area | Verification |
|---|---|
| FR-001 | Submit valid and invalid found-item forms; confirm required fields, short text, personal-data flags, photo requirement, pending status, and moderator-only visibility. |
| FR-002 | Submit a lost request and verify that matching approved findings are suggestions only. |
| FR-003 | Verify approved items appear, category filtering works, and rejected/returned items remain hidden. |
| FR-004 | Submit a claim without a detail and confirm it fails; submit it with a detail and confirm it stays pending and does not release the item. |
| FR-005 | Inspect rendered public markup and LocalStorage-facing public views for names, usernames, phones, and address fields. |
| FR-006 | Verify approval makes a listing public, rejection removes it, and return removes it from the feed. |
| Technical | Run directly in a browser, refresh, and confirm LocalStorage persistence, no framework/build dependencies, and no external API calls. |
| Responsive | Test at common phone and desktop widths; verify forms, cards, filters, dialogs, and text do not overflow. |
| Accessibility | Keyboard-tab through navigation and forms; verify labels, focus states, form errors, and status announcements. |
| Security edge cases | Test PII text, PII-like photos, duplicate claims, two claimants, valuable-item handling, cancellation, and erroneous return. |

## 10. Risks and Mitigations

- **Telegram versus web contradiction:** The documents repeatedly specify a Telegram bot, while the mandatory technical constraints require a static browser application. Mitigation: define this repository as a web-prototype representation, not a Telegram integration.
- **No real roles or authentication:** A browser-only app cannot secure moderator or administrator actions. Mitigation: show moderator/regular views within the prototype and label role switching as demo behavior; do not present it as real authorization.
- **No real anonymity:** LocalStorage is shared by the browser and is inspectable. Mitigation: store no real personal data and clearly scope anonymity as public-demo presentation, not production protection.
- **Photo moderation cannot be verified automatically:** Browser JavaScript cannot reliably detect names or faces in arbitrary photos. Mitigation: require an explicit moderator-review state and provide clear photo warnings; do not claim automated PII detection.
- **LocalStorage quota and privacy:** Large images can exceed limits and sensitive data may persist indefinitely. Mitigation: resize photos, limit size, provide clear reset/removal controls, and avoid real sensitive uploads.
- **Matching accuracy:** Keyword matching can produce false positives. Mitigation: present matches only as suggestions and require manual claim review.
- **Personal-data deletion:** LocalStorage cleanup is not equivalent to secure server deletion. Mitigation: implement returned/cancelled cleanup for demo records and document it as prototype behavior.
- **Missing school rules:** The responsible physical handoff location and moderation process are unspecified. Mitigation: require approved school-process decisions before production use.

## 11. Contradictions and Unresolved Decisions

- `README.md` and the feature documents require a Telegram bot, but [docs/requirements.md](requirements.md) requires a client-side HTML/CSS/JavaScript application. A static web prototype is the only implementation compatible with this repository.
- The product cannot provide real Telegram anonymity or anonymous communication without Telegram API/backend integration, both of which are prohibited.
- There is no existing source code or named application implementation, so this is a greenfield static MVP.
- The no-personal-data rule is incomplete. A precise validation rule for names and addresses is not specified.
- Photo metadata removal and original-photo retention have not been defined for browser storage.
- The moderation SLA, authorized moderator, archive duration, and exact 30-day expiry behavior are not defined.
- The claim question source is unclear: the finder can define it, the system can prompt a standard question, or a moderator can set it.
- “Lost” matching behavior needs category/keyword thresholds and conflict rules.
- License, privacy notice, school-pilot scope, and data retention disclosure are unresolved.

## 12. Items Requiring Clarification Before Implementation

Please approve one of these prototypes decisions:

1. Should the approved MVP be a full static demonstration of user and moderator screens, or only the public found-items/“I lost this” student flow?
2. Is `I found this` a lost-item demo submission, or should there also be a separate `I lost this` request feed?
3. Should photos use small LocalStorage-compatible previews with an upload limit, or should a demo use bundled/placeholder images only?
4. Who creates the ownership question: the finder, a moderator, or a fixed set of category questions?
5. Should match suggestions compare only category and simple keywords, or is a more specific rule desired?

The plan can proceed without answers to 1-5 only if an explicit MVP assumption is acceptable. My default assumption is the full static demo with a local role switch, preview images, finder-defined claim questions, and simple category/keyword matching.

## 13. Existing Implementation

No application source files or source directories exist. The repository currently contains documentation only. There is no existing implementation to preserve or modify.

## 14. Approval Gate

Do not modify application code until the prototype scope and unresolved decisions receive approval. Implementation should begin only after confirmation of this plan and the clarification answers, with particular attention to the static-prototype boundary versus real Telegram-bot requirements.
