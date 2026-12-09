### FR-001
Опис :
Бот має давати можливість додати знайдену річ

Вхідні дані :
- категорія
- опис
- місце
- фото

правила :
- опис не має бути занадто коротким
- без особистих даних (ім'я, номер телефону, адреса)
- фото обов'язкове

Результат :
Оголошення йде на перевірку до модератора, а потім з'являється в боті

Пріоритет : Must have

### FR-002
Опис :
Бот має давати можливість створити запит, якщо щось загубив

Вхідні дані :
- категорія
- опис та прикмети
- де приблизно загубив

правила :
- вказується місце в школі
- опис має бути зрозумілим

Результат :
Запит зберігається, а бот перевіряє, чи є схожі знахідки

Пріоритет : Must have

### FR-003
Опис :
Бот має показувати список речей, які вже знайшли

Вхідні дані :
- відкритий список знахідок
- фільтр по категорії (не обов'язково)

правила :
- не показувати речі, які вже повернули
- показувати тільки перевірені оголошення

Результат :
Користувач бачить знайдені речі з фото, описом і місцем

Пріоритет : Must have

### FR-004
Опис :
Має бути кнопка «Це моє», щоб заявити на знайдену річ

Вхідні дані :
- вибрана річ
- відповідь на питання про деталь речі

правила :
- поки не відповіш на питання, заявка не відправиться
- річ не віддається просто так по кліку

Результат :
Відповідь іде модератору або тому, хто знайшов річ

Пріоритет : Must have

### FR-005
Опис :
Спілкування через бота має бути анонімним

Вхідні дані :
- повідомлення для домовленості про повернення

правила :
- не показувати юзернейм, ім'я або номер телефону
- замість цього використовувати номери типу #A12

Результат :
Можна домовитись про повернення і не світити свої дані

Пріоритет : Must have

### FR-006
Опис :
Модератор має перевіряти оголошення і міняти їх статус

Вхідні дані :
- нове оголошення або заявка
- дія модератора (схвалити, відхилити, повернуто)

правила :
- без перевірки оголошення не публікується
- цінні речі віддаються тільки через відповідальну особу

Результат :
В стрічці немає сміття та особистих даних, а після повернення дані видаляються

Пріоритет : Must have
Technical Requirements
Technology Stack
HTML5
CSS3
Vanilla JavaScript
Architecture
Client-side web application.
No backend.
Separation of structure, styling, and application logic.
Data persistence using LocalStorage when required by the application functionality.
Project Structure
index.html
css/style.css
js/script.js
assets/
Technical Constraints
Do not use React, Angular, or Vue.
Do not use Bootstrap or Tailwind CSS.
Do not use Node.js as a backend server.
Do not use server-side databases.
Do not use third-party libraries.
Do not use external APIs.
Code Quality
Follow the KISS (Keep It Simple, Stupid) principle.
Follow the DRY (Don't Repeat Yourself) principle.
Use clear and descriptive variable names.
Organize application logic into functions.
Avoid code duplication.
Use semantic HTML.
Ensure responsive design across different screen sizes.
