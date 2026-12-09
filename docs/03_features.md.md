# 03. Product Features

Features are prioritized from MVP-critical functionality to future enhancements.

## 1. MVP: Core Features
The minimum set of features required to solve the core problem.

### 1.1. Creating an "I Found Something" Listing
- Entering the item category.
- Short description.
- Specifying the discovery location (e.g., locker room, classroom).
- Date and time found.
- Attaching 1–2 photos.
- Note for the moderator.

### 1.2. Creating an "I Lost Something" Request
- Selecting a category.
- Description of the item and distinctive features.
- Possible location where it was lost.
- Approximate date lost.
- Choosing the preferred contact method via the bot.

### 1.3. Browsing the Active Found-Items Feed
- Displaying found-item cards with a photo, short description, location, and date.
- Filtering by category.

### 1.4. "This Is Mine" Mechanism
- A button to claim an item.
- Requesting a unique detail (not included in the public description) to verify ownership.
- Forwarding the response to the moderator or finder for review.

### 1.5. Anonymous Communication
- Exchanging messages through the bot without exposing Telegram usernames or phone numbers.
- Using templated messages.

### 1.6. Basic Moderation
- Administrator review of listings before publication.
- Moderator capabilities: approve, reject with an explanation, request photo edits, mark as duplicate, and close the listing.

## 2. User Experience Improvements (Post-MVP)
Features that improve convenience and are not critical for the initial launch.

- **Automatic Match Notifications:** The bot checks the database when an "I Lost Something" request is created and suggests similar found items.
- **Status Management:** Active → Under Review → Found → Awaiting Pickup → Returned → Archived.
- **Editing and Cancellation:** Ability to update the description, add photos, or cancel a request (if the item is found at home).
- **Reminders:** Periodic notifications to users about the status of their active requests.
- **Basic Analytics for the School:** Statistics without personal data (number of items found/returned, problematic locations, top categories).

## 3. Future Capabilities
Planned after the core version stabilizes.

- **QR Code Integration:** Labeling items with stickers to quickly notify the owner when found.
- **Weekly Digest:** A report sent to the school chat summarizing new finds and returns.
- **Gamification:** Virtual points or badges of appreciation for active users ("Good Samaritan").
- **Multi-School Support:** Serving multiple schools with isolated data.
- **Web Version or PWA:** For convenient browsing of large photo galleries.
