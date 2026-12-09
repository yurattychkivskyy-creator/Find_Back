# 05. Security and Privacy Policy

## 1. General Principles
FindBack operates in a school environment with minors, making data security critical. The system is built on the following principles:
- **Privacy by Default:** Privacy settings are enabled by default.
- **Data Minimization:** Collecting only the necessary data.
- **Limited Retention:** Data is not stored indefinitely.

## 2. Photo Guidelines
Photos are the most sensitive type of data.
- **It is prohibited to publish photos showing:**
  - Full names, phone numbers, or home addresses.
  - Documents, cards, or wallets with personal details.
  - Other people's faces.
  - School gradebooks/registers or keys with address tags.
- **Process:** All photos undergo mandatory moderator review before publication. Metadata (such as geolocation) must be stripped.

## 3. Anonymity Rules
In public spaces (the found-items feed), users cannot see:
- Real names or Telegram usernames.
- Phone numbers.
- A child's class/grade (if it could identify them).

Instead, internal system codes are used (e.g., `Listing #F-245`). The actual link between a user ID and a listing is accessible only to the system and the moderator for operational purposes.

## 4. Item Handover Rules
Item returns are controlled to prevent fraud:
1. The user taps "This Is Mine".
2. The bot asks for a **unique detail** not included in the public description.
3. The moderator or finder reviews the answer.
4. Upon successful verification, a pickup time and location are scheduled.
5. **Physical handover** is carried out through a designated school staff member (administrator, teacher).
6. For valuable items (phones, keys, wallets), automatic handover based solely on a bot message is **prohibited**.

## 5. Data Lifecycle
- **Active listings:** Stored for a limited time (e.g., 30 days).
- **After return:** Personal data associated with the claim is deleted or anonymized.
- **Photos:** Deleted after the case is closed (unless required for auditing).
- **Right to be forgotten:** Users or parents can request the deletion of their data.

## 6. Technical Security (Tentative)
- Protection of the bot token.
- Validation of all input data.
- Rate limiting to protect against spam.
- Role-based access control (user, moderator, admin).
- Regular database backups.
