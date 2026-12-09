# 06. Workflows and Use Cases

This document describes high-level user interaction scenarios with the FindBack system.

## 1. Scenario: A Student Finds an Item
1. The student opens the bot and selects **"I Found Something"**.
2. Specifies the category, description, location where it was found, and attaches a photo.
3. The bot sends the data for **moderation**.
4. A moderator checks the photo (ensuring no personal data is visible) and the text.
5. Once approved, the listing is published in the general found-items feed.

## 2. Scenario: Parents Look for a Lost Item
1. Parents open the bot and select **"I Lost Something"**.
2. Specify the description, possible location where it was lost, and date.
3. *(Optional)* The bot checks the database for similar found items and suggests matches.
4. If a match is found, parents tap **"This Is Mine"**.
5. The bot asks for a **unique detail** (verification question).
6. The answer is sent to the moderator.
7. Once ownership is confirmed, a pickup time and location are scheduled.

## 3. Scenario: Moderator Workflow
1. The moderator receives a notification about a new listing.
2. Checks compliance with rules (photo without personal data, appropriate description).
3. **Actions:**
   * *Approve:* The listing becomes public.
   * *Reject:* A reason is sent (e.g., "remove the phone number from the photo").
   * *Merge:* If it is a duplicate of an existing record.
4. When processing a "This Is Mine" claim: compares the user's answer against the actual item.

## 4. Scenario: Verification and Handover
1. The user answers the bot's verification question.
2. The moderator confirms the answer is correct.
3. A handover scheduling record is created.
4. The owner comes to the designated location (e.g., the duty officer's room).
5. The responsible person physically hands over the item.
6. The moderator changes the listing status to **"Returned"**.
7. The bot closes the case, and personal data is deleted/anonymized.

## 5. Scenario: Handling Edge Cases
* **Duplicates:** If two users create requests for the same item, the moderator merges them or closes one as a duplicate.
* **Ownership Conflict:** If two people claim the same item, priority is given to the one who provided a more unique detail, or an administrator makes the decision based on additional evidence.
* **Spam/Violations:** The user is blocked, the listing is deleted, and the actions are recorded in the log.
