# FindBack

**FindBack** is a Telegram bot for finding and returning lost items at school.

The product is designed to replace chaotic messages in school chats with a structured system where users can quickly report a found item, locate a lost belonging, anonymously arrange a return, and record the outcome.

---

## Table of Contents

- [Project Status](#project-status)
- [Problem](#problem)
- [Solution](#solution)
- [Target Audience](#target-audience)
- [Key Principles](#key-principles)
- [Features](#features)
  - [MVP: Core Features](#mvp-core-features)
  - [User Experience Improvements](#user-experience-improvements)
  - [Future Capabilities](#future-capabilities)
- [Privacy and Security](#privacy-and-security)
  - [Data Collected](#data-collected)
  - [Data Not Collected](#data-not-collected)
  - [Photo Guidelines](#photo-guidelines)
  - [Anonymity Rules](#anonymity-rules)
  - [Item Handover Rules](#item-handover-rules)
  - [Data Retention and Deletion](#data-retention-and-deletion)
- [Risks and Mitigations](#risks-and-mitigations)
- [Test Scenarios](#test-scenarios)
- [High-Level Use Cases](#high-level-use-cases)
- [Roadmap](#roadmap)
- [Tentative Tech Stack](#tentative-tech-stack)
- [Next Steps](#next-steps)
- [License](#license)

---

## Project Status

- [x] Problem analysis
- [x] Solution ideation
- [x] Concept selection: Telegram bot
- [x] MVP feature definition
- [x] Security risk analysis
- [ ] Detailed user flow design
- [ ] Technical architecture
- [ ] Prototype development
- [ ] Testing
- [ ] School rollout

**Current phase:** design and pre-development preparation.

---

## Problem

Items are regularly lost in schools: clothing, shoes, backpacks, pencil cases, phones, keys, textbooks, sports uniforms, etc.

Currently, information about found items is usually spread through:

- school chats on Telegram, Viber, or WhatsApp;
- word of mouth;
- paper notices;
- a physical "Lost and Found" corner.

These methods have serious drawbacks:

- messages quickly get lost in the chat stream;
- there is no unified catalog of found items;
- items cannot be filtered by category, location, or date;
- users often post names, phone numbers, or photos containing personal data;
- it is hard to tell if an item has already been returned to its owner;
- there is no secure mechanism to verify ownership;
- items may sit unclaimed for a long time even after they have been found.

---

## Solution

**FindBack** is a Telegram bot that serves as a single structured channel for reporting found and lost items within a school.

Core idea:

> Instead of posting in a chaotic chat, users create standardized records through the bot. The bot helps match "I lost" and "I found" reports, provides anonymous communication, and releases an item only after verification.

The product does not force students, parents, or teachers to install a new app. It works inside a messenger they already use.

---

## Target Audience

### Primary Users

- **Students** — those who lose or find items.
- **Parents** — often search for items on behalf of their children.
- **Teachers and homeroom teachers** — help organize searches within their class.
- **School support staff** — cleaners, security guards, and duty staff who frequently find items.
- **System administrator / moderator** — the responsible person who reviews listings and oversees item handovers.

### Secondary Stakeholders

- School administration.
- Social worker or psychologist.
- Technical support, if the bot is maintained by an IT coordinator.

---

## Key Principles

FindBack is built around the following principles:

1. **Privacy by Default**  
   Children's personal data must not be public.

2. **Data Minimization**  
   Only what is necessary to find and return an item is collected.

3. **Anonymity**  
   Users communicate through the bot rather than directly with each other.

4. **Moderation**  
   New listings and photos are reviewed before publication.

5. **Secure Handover**  
   An item is handed over only after ownership is confirmed.

6. **Limited Retention**  
   Data is not stored indefinitely. Once a case is closed, personal information is deleted or anonymized.

7. **Simplicity**  
   The interface must be intuitive even for children and parents who are not tech-savvy.

---

## Features

Below are the features organized by priority.

---

### MVP: Core Features

This is the minimum set of features without which the product does not solve the problem.

#### 1. Create an "I Found Something" Listing

A user can report a found item.

**Listing data:**

- item category;
- short description;
- location found;
- date and time found;
- 1–2 photos;
- note for the moderator.

**Usage example:**

> A student finds a blue beanie in the locker room. They open the bot, select "I Found Something", choose the "Clothing" category, write "blue beanie", location "locker room, 2nd floor", and attach a photo.

---

#### 2. Create an "I Lost Something" Request

A user can report a lost item.

**Request data:**

- category;
- description;
- distinctive features;
- possible location lost;
- approximate date;
- preferred contact method via the bot.

**Usage example:**

> Parents notice their child came home without a pencil case. They create an "I Lost Something" request, specifying "pencil case", color, pattern, classroom, or area where it might have been lost.

---

#### 3. Browse the Active Found-Items Feed

Users can browse a list of items that have already been found.

**Capabilities:**

- found-item cards;
- photo;
- short description;
- location found;
- date;
- category filters.

**Usage example:**

> A student is looking for their jacket. They open "Found Items", select the "Clothing" filter, and browse the latest 20 listings.

---

#### 4. "This Is Mine" Button

A user can claim that a found item belongs to them.

**Important:**

- the claimant does not receive the item automatically;
- the bot asks for an additional detail for verification;
- the claim is forwarded to the moderator or the finder.

**Usage example:**

> A user sees a photo of a blue pencil case and taps "This Is Mine". The bot asks: "What pattern is on the inside of the pencil case?" The user answers, and the response is sent for review.

---

#### 5. Anonymous Communication via the Bot

Users can coordinate item returns without revealing personal contact details.

**MVP minimum:**

- templated messages;
- forwarding the response to the moderator or finder;
- no direct access to the other party's Telegram username.

**Usage example:**

> The finder receives a message from the bot: "User #A12 is claiming this item. Verification answer: ...". They can reply through the bot without knowing the claimant's phone number.

---

#### 6. Basic Moderation

Before publication, a listing must be reviewed by an administrator.

**A moderator can:**

- approve a listing;
- reject with an explanation;
- request photo edits;
- flag a suspicious record;
- close a listing as a duplicate.

**Usage example:**

> A user uploads a photo of a jacket showing a label with a child's name. The moderator rejects the post and asks to cover or mask the personal data.

---

### User Experience Improvements

These features are not critical for the initial launch, but they make the product more convenient.

#### 1. Automatic Potential Match Notifications

When an "I Lost Something" request is created, the bot checks the found-items database and suggests potential matches.

**Usage example:**

> A user creates a request "lost black backpack". The bot immediately shows: "Possible match: black backpack found in Room 204. View?"

---

#### 2. Listing Status Management

The user or moderator can update the status:

- active;
- under review;
- found;
- awaiting pickup;
- returned;
- archived.

**Usage example:**

> After returning a jacket, the moderator marks the listing as "Returned". It disappears from the public feed.

---

#### 3. Editing and Canceling a Listing

Users can update the description, add a photo, or cancel a request if the item is found at home.

**Usage example:**

> Parents created a request for a lost phone, but found it at home in the evening. They tap "Cancel Request".

---

#### 4. Reminders for Active Listings

The bot can periodically remind users to check the status of their requests.

**Usage example:**

> After 3 days, the bot writes: "Your request for a lost beanie is still active. Has the item been found? Yes / No / Delete".

---

#### 5. Basic Analytics for the School

The administration can view statistics without personal data:

- how many items were found;
- how many were returned;
- which categories are lost most often;
- which locations are the most problematic.

**Usage example:**

> The school sees that sports uniforms are most frequently lost in the locker room and decides to improve locker labeling.

---

### Future Capabilities

These features are planned after the MVP stabilizes.

#### 1. QR Code Integration for Labeling Items

Parents can print QR code stickers and attach them to belongings. If someone finds an item, they scan the code and quickly notify the owner via the bot.

---

#### 2. Weekly Found-Items Digest

The bot can send a brief report to the school chat:

- new found items;
- returned items;
- items that have been waiting for their owner for a long time.

---

#### 3. "Good Samaritan" Gamification

Users who actively report found items can earn virtual points or badges of appreciation.

---

#### 4. Multi-School Support

A single bot can serve multiple schools as long as each school's data is isolated.

---

#### 5. Web Version or PWA

For easier browsing of a large number of photos, a web interface connected to the bot can be added.

---

## Privacy and Security

Because FindBack operates in a school environment with underage users, data security is a critical requirement.

---

### Data Collected

| Data | Purpose | Note |
|---|---|---|
| Telegram User ID | Identifying the user in the system | Not shown publicly |
| Item description | Search and identification | Must not contain full name, phone, or address |
| Item category | Filtering and structuring | E.g.: clothing, electronics, stationery |
| Location found/lost | Narrowing the search | School locations only: room, floor, locker room |
| Date and time | Listing relevance | Can store date without excessive precision |
| Item photo | Visual identification | Mandatory moderation |
| Listing status | Tracking the return process | Active, under review, returned, archived |
| Bot messages | Coordinating handover | Stored only within the scope of a specific case |
| User role | Access permissions | Student, parent, teacher, moderator |
| Moderator action log | Accountability | Who approved, rejected, deleted, or changed status |

---

### Data Not Collected

FindBack must not collect the following data:

- phone number;
- home address;
- child's full name;
- date of birth;
- passport details;
- national ID / tax ID;
- document series and numbers;
- medical data;
- biometric data;
- real-time geolocation;
- access to the user's contacts;
- passwords;
- access tokens;
- financial information;
- photos of documents;
- photos showing other people's faces;
- photos showing names, phone numbers, addresses, or class names, unless necessary and anonymized.

---

### Photo Guidelines

Photos are the most sensitive data type in the system.

**Mandatory rules:**

1. Photos must not show:
   - full names;
   - phone numbers;
   - home addresses;
   - documents;
   - other people's faces;
   - school gradebooks/registers;
   - cards or wallets with personal details;
   - keys with address tags.

2. Photos are reviewed by a moderator before publication.

3. If a photo contains personal data, the post is rejected or the photo is edited.

4. Photo metadata, including geolocation, must be stripped or not stored.

5. Original photos are stored only as long as necessary and are not publicly accessible.

---

### Anonymity Rules

Publicly, users must not see:

- Telegram username;
- real name;
- phone number;
- child's class/grade, if it could identify them;
- address;
- other personal details.

Instead, the system can use internal codes, for example:

- `User #A12`
- `Listing #F-245`
- `Claim #R-091`

The actual link between a user and a listing is visible only to the moderator or the system for operational purposes.

---

### Item Handover Rules

Returning an item must be controlled.

**Basic process:**

1. The user taps "This Is Mine".
2. The bot asks for a unique detail not included in the public description.
3. The moderator or finder reviews the answer.
4. If verification succeeds, a pickup location and time are set.
5. The physical handover takes place through a designated school staff member.
6. The moderator marks the item as "Returned".
7. Personal data associated with the claim is deleted or anonymized.

**For valuable items:**

Phones, tablets, keys, wallets, and jewelry are handed over only through an administrator or designated staff member. Automatic handover based solely on a bot message is prohibited.

---

### Data Retention and Deletion

The system must adhere to the principle of limited retention.

**Recommended policy:**

- active listings are stored for, e.g., 30 days;
- after an item is returned, personal data is deleted or anonymized;
- photos are deleted after the case is closed, unless needed for auditing;
- messages between users are stored only until the specific case is resolved;
- general statistics are kept without personal data;
- a user or parent can request deletion of their data.

---

## Risks and Mitigations

| Risk | Description | Mitigation |
|---|---|---|
| Personal data leak via photos | Photos may contain names, phone numbers, addresses, or documents | Mandatory moderation, photo editing, ban on publishing sensitive images |
| Identity exposure via Telegram | Bot might display a username or profile name | Public use of internal codes, prohibition on displaying usernames |
| False item claims | A user might claim someone else's item as their own | Unique verification detail, moderation, "under review" status |
| Fraud | A bad actor might try to obtain someone else's item | Handover only via administrator, action log, strict verification for valuables |
| Bullying via anonymous chat | Users might send insults or threats | Templated messages, filters, "Report" button, blocking |
| Spam and fake listings | Someone might create many false entries | Rate limits, moderation, repeat-offense checks, school invite code |
| Excessive data retention | System keeps photos and names for too long | Automatic archiving, deletion after case closure |
| Unrestricted admin access | A single moderator sees all data | Role-based access, action logs, export limits, backup administrators |
| False automatic matches | Bot might mismatch items | Automatic search as a suggestion only, manual confirmation required |
| Dependency on Telegram | Platform may become unavailable or change policies | Data backups, migration plan, option for a web interface |
| Risk to minors | Children might accidentally disclose personal data | Simple warnings, moderation, ban on collecting names/phones/addresses |
| Conflict due to unclear procedure | Unclear who hands over the item, where, and how | Clear school regulations, designated staff member, defined storage location |

---

## Test Scenarios

Before launch, it is essential to test not only the "happy path" but also edge and failure cases.

### Privacy and Data

- User uploads a photo with a visible full name.
- Phone number is visible in the photo.
- Another child's face is visible in the photo.
- User accidentally includes a home address in the description.
- Bot attempts to display a Telegram username on a public card.
- A message can be forwarded in a way that reveals the author.
- User requests deletion of their data.
- Parents request deletion of their child's data.

### Search and Matching

- Blue jacket found, blue jacket lost.
- Black jacket found, but the system mistakenly suggests it as a match.
- Two identical pens in the same classroom.
- Two phones of the same model.
- Lost item is described too vaguely.
- User does not respond to a match notification.
- Listing is created at night; moderator only sees it in the morning.
- Item has already been returned, but the "I lost" request is still active.
- User edits the description after publication.
- Parents and child create duplicate requests for the same item.

### Handover and Conflicts

- Two people claim the same item.
- One claimant knows an obvious detail, the other knows a unique one.
- User claims to be a parent but cannot verify it.
- Item is valuable: phone, tablet, keys.
- Item is sensitive: medication, wallet.
- Moderator has doubts and denies handover.
- Owner cannot come to school for several days.
- Database status is "found", but the item is physically missing.
- Mistakenly marked as "returned".
- Need to revert the "returned" status.

### Abuse

- User creates 20 fake listings.
- Text contains a link to an external website.
- Text contains a phone number.
- User writes insults.
- User sends an inappropriate photo.
- User tries to obtain someone else's item.
- User copies someone else's photo from the internet.
- User repeatedly violates rules.
- Administrator abuses access.
- Bot receives spam via external integrations.

### Technical and Operational Situations

- Telegram is temporarily unavailable.
- User deletes their Telegram account.
- Bot restarts.
- Database is restored from a backup.
- Bot token is changed.
- Administrator is sick and cannot moderate.
- School holidays, and no one is accepting items.
- Item is physically present, but there is no digital record.
- Digital record exists, but the item is physically missing.
- User does not understand the bot's instructions.

---

## High-Level Use Cases

### 1. Student Finds an Item

1. Student opens the bot.
2. Selects "I Found Something".
3. Specifies category, description, and location.
4. Attaches a photo.
5. Bot sends the listing for moderation.
6. Moderator checks the photo and text.
7. Listing is published in the found-items feed.

---

### 2. Parents Search for a Lost Item

1. Parents open the bot.
2. Select "I Lost Something".
3. Provide item description, possible location, and date.
4. Bot checks for potential matches.
5. If a similar item is found, parents receive a notification.
6. Parents tap "This Is Mine".
7. Bot asks for a unique detail.
8. Moderator confirms ownership.
9. Pickup location and time are scheduled.

---

### 3. Moderator Processes a New Found Item

1. Moderator receives a notification about a new listing.
2. Checks photo, description, and location.
3. If personal data is present — rejects or requests edits.
4. If everything is fine — approves publication.
5. If the listing is a duplicate — merges or closes it.

---

### 4. Owner Verification

1. User taps "This Is Mine".
2. Bot displays a question about a unique detail.
3. User answers.
4. Answer is sent to the moderator.
5. Moderator compares it against the actual item.
6. If confirmed — a handover record is created.
7. If not — the claim is rejected without disclosing other claimants' data.

---

### 5. Physical Return of the Item

1. Owner arrives at the designated location.
2. Moderator or designated staff member inspects the item.
3. Item is handed over to the owner.
4. Moderator marks the listing as "Returned".
5. Bot closes the case.
6. Personal data is deleted or anonymized.

---

## Roadmap

### Phase 0: Preparation

- Identify a pilot school.
- Assign a moderator.
- Agree on a physical storage location for items.
- Create simple user guidelines.
- Prepare the privacy policy text.

---

### Phase 1: MVP

- Launch the Telegram bot.
- Create "I Found Something" and "I Lost Something" listings.
- Found-items feed.
- Category filters.
- "This Is Mine" button.
- Basic moderation.
- Anonymous messaging via the bot.
- Listing statuses.

---

### Phase 2: Improvements

- Automatic potential match suggestions.
- Editing and canceling listings.
- User reminders.
- Handover log.
- Basic school statistics.
- Bot menu UX improvements.

---

### Phase 3: Scaling

- QR code integration.
- Weekly digests.
- Gamification.
- Multi-school support.
- Web interface or PWA.
- Advanced analytics reports.

---

## Tentative Tech Stack

This is not a final decision, but a preliminary direction for the next design phase.

### Client Side

- Telegram Bot API.
- Inline buttons.
- Photos via Telegram media.
- Possible webhook or long polling.

### Server Side

- Backend for handling bot commands.
- Database for listings, users, statuses, and logs.
- Moderation module.
- Notification module.
- Data deletion/anonymization module.

### Storage

- Object storage for photos, if needed.
- Relational database for structured records.
- Logs and action histories.

### Security

- Bot token protection.
- Input data validation.
- Rate limiting.
- File validation.
- Role-based access control.
- Backups.

---

## Next Steps

1. Write out the detailed **user flow** for each user type.
2. Define exact bot message copy.
3. Design the database schema.
4. Define moderation rules and SLA for administrators.
5. Prepare the school privacy policy.
6. Choose the technology stack.
7. Build a prototype and test it with a limited group.

---

## License

Not yet determined. For an open repository, an option such as the MIT License or another suitable license can be chosen.
