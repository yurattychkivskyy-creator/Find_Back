# 01. Problem Statement and Product Value (FindBack)

## 1. Problem Description
In a school environment, personal belongings are regularly lost: clothing, shoes, backpacks, pencil cases, phones, keys, textbooks, and sports uniforms. Currently, the process of finding and returning these items is chaotic and inefficient. The lack of a centralized, structured system causes valuable items to remain unreturned for a long time even after being found, while communication between finders and owners carries risks to children's safety and privacy.

## 2. Target Audience
The product is designed for members of the school community, who can be divided into two groups:

**Primary Users:**
* **Students:** directly lose or find items.
* **Parents:** often initiate searches on behalf of their children.
* **Teachers and homeroom teachers:** help organize searches within their classes.
* **School support staff:** cleaners, security guards, and duty staff, who physically find items most often.
* **System administrator / moderator:** the responsible person who reviews listings, oversees item handovers, and enforces rules.

**Secondary Stakeholders:**
* School administration.
* Social worker or school psychologist.
* IT coordinator (if technical support for the bot is handled by the school).

## 3. Existing Solutions
Currently, schools use the following methods to handle lost items:
1. **School chats** in messengers (Telegram, Viber, WhatsApp).
2. **Word of mouth** among students, teachers, and parents.
3. **Paper notices** on school bulletin boards.
4. **Physical "Lost and Found" corner** (a box or shelf in a designated area of the school).

## 4. Shortcomings of Existing Solutions
Current approaches have systemic flaws that make them ineffective:
* **Information noise:** messages in chats quickly get lost in the general conversation stream.
* **Lack of structure:** there is no unified catalog of found items; it is impossible to filter by category, location, or date.
* **Privacy threats:** users frequently post names, phone numbers, or photos showing children's personal data.
* **Lack of status transparency:** it is hard to tell whether an item has already been returned to its owner, leading to duplicated effort.
* **Lack of security:** there is no reliable mechanism to verify ownership, creating a risk of fraud or handing an item to the wrong person.

## 5. Product Value
The **FindBack** Telegram bot eliminates the shortcomings of existing methods by providing the following value:

* **Structure and Searchability:** Replaces chaotic chats with a unified catalog featuring filters by category, location, and date, dramatically speeding up searches.
* **Security and Privacy by Default:** Anonymous communication through the bot without exposing phone numbers or names. Mandatory pre-moderation of photos to prevent personal data leaks.
* **Reliable Ownership Verification:** A mechanism that asks for unique details (not included in the public description) before handing over an item, minimizing the risk of fraud.
* **Low Barrier to Entry:** The product runs in Telegram—a messenger the target audience already uses daily. No need to install new apps.
* **Control and Analytics for the School:** A clear listing lifecycle (active → under review → returned → archived) and access to anonymized statistics (which items are lost most often and in which locations), helping the school improve its infrastructure.
