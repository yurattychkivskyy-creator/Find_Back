"use strict";

const STORAGE_KEY = "findback.prototype.v1";
const CLAIM_DETAILS = new Map();

const state = {
  items: [],
  requests: [],
  claims: []
};

let photoPreviewReady = false;
let photoPreviewProcessing = false;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function createId(prefix) {
  const random = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${random}`;
}

function createSeedState() {
  return {
    items: [
      {
        id: "F-245",
        category: "Одяг",
        description: "Синя зимова шапка без візерунків",
        location: "Роздягальня, 2 поверх",
        date: "2026-12-05",
        image: "",
        status: "approved",
        note: "Перевірено зразковим модератором",
        createdAt: "2026-12-05T10:20:00.000Z"
      },
      {
        id: "F-246",
        category: "Канцелярія",
        description: "Сірий пенал із жовтими замками",
        location: "Кабінет 204",
        date: "2026-12-06",
        image: "",
        status: "approved",
        note: "Цінна річ видається через вахту",
        createdAt: "2026-12-06T12:10:00.000Z"
      },
      {
        id: "F-247",
        category: "Аксесуари",
        description: "Чорні ключі на зеленому брелоку",
        location: "Коридор біля їдальні",
        date: "2026-12-07",
        image: "",
        status: "pending",
        note: "Потрібно перевірити фото",
        createdAt: "2026-12-07T08:30:00.000Z"
      }
    ],
    requests: [],
    claims: []
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      const seed = createSeedState();
      state.items = seed.items;
      state.requests = seed.requests;
      state.claims = seed.claims;
      saveState();
      return;
    }

    const parsed = JSON.parse(saved);
    state.items = Array.isArray(parsed.items) ? parsed.items : [];
    state.requests = Array.isArray(parsed.requests) ? parsed.requests : [];
    state.claims = Array.isArray(parsed.claims) ? parsed.claims : [];
  } catch (error) {
    console.warn("Не вдалося завантажити локальні дані.", error);
    const seed = createSeedState();
    state.items = seed.items;
    state.requests = seed.requests;
    state.claims = seed.claims;
  }
}

function saveState() {
  try {
    const persisted = {
      items: state.items,
      requests: state.requests.map((request) => ({
        id: request.id,
        category: request.category,
        description: request.description,
        location: request.location,
        date: request.date,
        status: request.status,
        createdAt: request.createdAt
      })),
      claims: state.claims.map((claim) => ({
        id: claim.id,
        itemId: claim.itemId,
        status: claim.status,
        createdAt: claim.createdAt,
        detailProvided: Boolean(CLAIM_DETAILS.has(claim.id))
      }))
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch (error) {
    console.warn("Не вдалося зберегти локальні дані.", error);
    showToast("Не вдалося зберегти дані у LocalStorage. Перевірте ліміт сховища браузера.");
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(value) {
  if (!value) return "Дата не вказана";
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("uk-UA", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(date);
}

function containsPersonalData(text) {
  const value = String(text || "");
  return {
    phone: /(?:\+?\d[\d\s().-]{7,}\d)/u.test(value),
    email: /[\w.-]+@[\w.-]+\.[A-Za-z]{2,}/u.test(value),
    contactLink: /https?:\/\//iu.test(value),
    address: /(?:вул\.|вулиц|адрес|домашн|проспект|провул)/iu.test(value),
    telegram: /(?:t\.me\/|telegram|телеграм|@\w+)/iu.test(value)
  };
}

function validateText(text, minimumLength) {
  const trimmed = text.trim();
  if (trimmed.length < minimumLength) {
    return `Опис має містити щонайменше ${minimumLength} символів.`;
  }

  const risks = containsPersonalData(trimmed);
  if (risks.phone) return "Не вказуйте номер телефону в описі.";
  if (risks.email) return "Не вказуйте адресу електронної пошти в описі.";
  if (risks.contactLink) return "Не додавайте посилання на сторонні ресурси.";
  if (risks.address) return "Не вказуйте домашню адресу.";
  if (risks.telegram) return "Не вказуйте Telegram або інший месенджер у публічному описі.";

  return "";
}

function switchView(viewName) {
  $$(".view").forEach((view) => {
    const active = view.id === `${viewName}-view`;
    view.classList.toggle("active", active);
    view.hidden = !active;
  });

  $$(".nav-button").forEach((button) => {
    const active = button.dataset.view === viewName;
    button.classList.toggle("active", active);
    if (active) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  window.scrollTo({ top: 0, behavior: "auto" });

  if (viewName === "moderator") {
    renderModeratorQueue();
  }
  if (viewName === "feed") {
    renderFeed();
  }
}

function renderFeed() {
  const filter = $("#category-filter").value;
  const approvedItems = state.items.filter((item) => {
    return item.status === "approved" && (filter === "all" || item.category === filter);
  });

  $("#feed-status").textContent = approvedItems.length
    ? `Показано ${approvedItems.length} перевірених знахідок.`
    : "Немає перевірених знахідок для цього фільтра.";

  const grid = $("#items-grid");
  grid.replaceChildren();

  if (!approvedItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.style.gridColumn = "1 / -1";
    empty.textContent = "Схожих знахідок зараз немає.";
    grid.append(empty);
    return;
  }

  approvedItems
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .forEach((item) => {
      const card = document.createElement("article");
      card.className = "item-card";

      if (item.image) {
        const image = document.createElement("img");
        image.className = "item-photo";
        image.src = item.image;
        image.alt = `Фото речі: ${item.description}`;
        card.append(image);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "item-photo item-photo-placeholder";
        placeholder.setAttribute("aria-label", "Фото ще не додано в демонстраційних даних");
        placeholder.textContent = item.category.slice(0, 1).toUpperCase();
        card.append(placeholder);
      }

      const content = document.createElement("div");
      content.className = "item-content";

      const meta = document.createElement("div");
      meta.className = "item-meta";

      const category = document.createElement("span");
      category.className = "category-chip";
      category.textContent = item.category;

      const id = document.createElement("span");
      id.textContent = `Оголошення #${item.id}`;
      meta.append(category, id);

      const heading = document.createElement("h2");
      heading.textContent = item.description;

      const location = document.createElement("p");
      location.className = "item-location";
      location.textContent = `${item.location} · ${formatDate(item.date)}`;

      const actions = document.createElement("div");
      actions.className = "card-actions";
      const claimButton = document.createElement("button");
      claimButton.type = "button";
      claimButton.className = "button primary small";
      claimButton.textContent = "Це моє";
      claimButton.dataset.claimItem = item.id;
      actions.append(claimButton);

      content.append(meta, heading, location, actions);
      card.append(content);
      grid.append(card);
    });
}

function createFilePreview(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.match(/^image\/(jpeg|png|webp)$/)) {
      reject(new Error("Дозволені лише JPEG, PNG або WebP."));
      return;
    }

    if (file.size === 0) {
      reject(new Error("Файл фото порожній."));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      reject(new Error("Розмір фото має бути не більше 5 МБ."));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxWidth = 600;
        const scale = Math.min(1, maxWidth / image.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.onerror = () => reject(new Error("Не вдалося прочитати фото."));
      image.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Не вдалося прочитати файл фото."));
    reader.readAsDataURL(file);
  });
}

function addOptionValues(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function handleFoundSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = addOptionValues(form);
  const errors = [];

  if (!values.category) errors.push("Оберіть категорію.");
  if (!values.location || values.location.trim().length < 3) errors.push("Вкажіть місце знахідки щонайменше з 3 символів.");
  if (values.location && values.location.trim().length > 100) errors.push("Місце знахідки має містити не більше 100 символів.");

  const descriptionError = validateText(values.description || "", 10);
  if (descriptionError) errors.push(descriptionError);
  if (values.description && values.description.trim().length > 300) errors.push("Опис має містити не більше 300 символів.");

  const noteError = validateText(values.note || "", 0);
  if (values.note && noteError) errors.push(`Примітка: ${noteError}`);
  if (values.note && values.note.trim().length > 300) errors.push("Примітка має містити не більше 300 символів.");

  const photo = $("#found-photo").files[0];
  if (!photo) {
    errors.push("Додайте фото речі.");
  } else if (photoPreviewProcessing) {
    errors.push("Зачекайте, поки фото завершить попередню обробку.");
  } else if (!photoPreviewReady) {
    errors.push("Обробіть фото ще раз або виберіть допустимий JPEG, PNG або WebP-файл.");
  }

  $("#found-errors").textContent = errors.join(" ");
  if (errors.length) return;

  const preview = $("#photo-preview").dataset.preview;
  const item = {
    id: createId("F"),
    category: values.category,
    description: values.description.trim(),
    location: values.location.trim(),
    date: new Date().toISOString().slice(0, 10),
    image: preview || "",
    status: "pending",
    note: values.note ? values.note.trim() : "",
    createdAt: new Date().toISOString()
  };

  state.items.push(item);
  saveState();
  form.reset();
  photoPreviewReady = false;
  photoPreviewProcessing = false;
  $("#photo-preview").hidden = true;
  $("#photo-preview").removeAttribute("data-preview");
  $("#found-errors").textContent = "";
  showToast(`Оголошення ${item.id} відправлено на перевірку модератора.`);
  switchView("moderator");
}

function getMatchScore(request, item) {
  if (item.status !== "approved") return 0;
  if (request.category !== item.category) return 0;

  const descriptionWords = String(request.description || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 4);
  const itemText = `${item.description} ${item.location}`.toLowerCase();
  return descriptionWords.filter((word) => itemText.includes(word)).length;
}

function handleLostSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = addOptionValues(form);
  const errors = [];

  if (!values.category) errors.push("Оберіть категорію.");
  if (!values.location || values.location.trim().length < 3) errors.push("Вкажіть можливе місце в школі.");
  if (values.location && values.location.trim().length > 100) errors.push("Місце втрати має містити не більше 100 символів.");

  const descriptionError = validateText(values.description || "", 10);
  if (descriptionError) errors.push(descriptionError);
  if (values.description && values.description.trim().length > 300) errors.push("Опис має містити не більше 300 символів.");

  $("#lost-errors").textContent = errors.join(" ");
  if (errors.length) return;

  const request = {
    id: createId("R"),
    category: values.category,
    description: values.description.trim(),
    location: values.location.trim(),
    date: values.date || "",
    status: "active",
    createdAt: new Date().toISOString()
  };

  state.requests.push(request);
  saveState();

  const matches = state.items
    .map((item) => ({ item, score: getMatchScore(request, item) }))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);

  renderMatches(matches);
  showToast(`Запит ${request.id} збережено локально. Збіги є лише підказкою.`);
}

function renderMatches(matches) {
  const container = $("#matches-results");
  container.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "Схожих перевірених знахідок не знайдено. Це не означає, що річ не знайдена.";
    container.append(empty);
    return;
  }

  matches.forEach(({ item }) => {
    const card = document.createElement("article");
    card.className = "match-card";

    const heading = document.createElement("h3");
    heading.textContent = `Оголошення #${item.id}`;

    const description = document.createElement("p");
    description.textContent = item.description;

    const location = document.createElement("p");
    location.className = "muted";
    location.textContent = `${item.location} · ${formatDate(item.date)}`;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "button small";
    button.textContent = "Відкрити в стрічці";
    button.addEventListener("click", () => {
      $("#category-filter").value = item.category;
      switchView("feed");
    });

    card.append(heading, description, location, button);
    container.append(card);
  });
}

function openClaimDialog(itemId) {
  $("#claim-item-id").value = itemId;
  $("#claim-detail").value = "";
  $("#claim-errors").textContent = "";

  const dialog = $("#claim-dialog");
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function submitClaim(event) {
  event.preventDefault();
  const detail = $("#claim-detail").value.trim();
  if (detail.length < 5) {
    $("#claim-errors").textContent = "Опишіть унікальну деталь щонайменше з 5 символів.";
    return;
  }
  if (detail.length > 200) {
    $("#claim-errors").textContent = "Унікальна деталь має містити не більше 200 символів.";
    return;
  }

  const risks = containsPersonalData(detail);
  if (risks.phone) {
    $("#claim-errors").textContent = "Не вказуйте номер телефону в перевірочній деталі.";
    return;
  }
  if (risks.email) {
    $("#claim-errors").textContent = "Не вказуйте адресу електронної пошти в перевірочній деталі.";
    return;
  }
  if (risks.contactLink) {
    $("#claim-errors").textContent = "Не додавайте посилання в перевірочну деталь.";
    return;
  }
  if (risks.address) {
    $("#claim-errors").textContent = "Не вказуйте домашню адресу в перевірочній деталі.";
    return;
  }
  if (risks.telegram) {
    $("#claim-errors").textContent = "Не вказуйте Telegram або інший месенджер у перевірочній деталі.";
    return;
  }

  const itemId = $("#claim-item-id").value;
  const claim = {
    id: createId("R"),
    itemId,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  state.claims.push(claim);
  CLAIM_DETAILS.set(claim.id, detail);
  saveState();

  $("#claim-dialog").close();
  showToast(`Заявка ${claim.id} створена. Річ не видана і очікує перевірки модератора.`);
  switchView("moderator");
}

function renderModeratorQueue() {
  const pendingItems = state.items.filter((item) => item.status === "pending");
  const pendingContainer = $("#pending-items");
  pendingContainer.replaceChildren();

  if (!pendingItems.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Нових оголошень немає.";
    pendingContainer.append(empty);
  } else {
    pendingItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "queue-card";

      const heading = document.createElement("h3");
      heading.textContent = `${item.category} · Оголошення #${item.id}`;

      const description = document.createElement("p");
      description.textContent = item.description;

      const location = document.createElement("p");
      location.className = "muted";
      location.textContent = `${item.location} · ${formatDate(item.date)}`;

      const note = document.createElement("p");
      note.className = "muted";
      note.textContent = item.note ? `Примітка: ${item.note}` : "Примітка відсутня";

      const actions = document.createElement("div");
      actions.className = "queue-actions";

      const approve = document.createElement("button");
      approve.type = "button";
      approve.className = "button primary small";
      approve.textContent = "Схвалити";
      approve.dataset.approveItem = item.id;

      const reject = document.createElement("button");
      reject.type = "button";
      reject.className = "button danger small";
      reject.textContent = "Відхилити";
      reject.dataset.rejectItem = item.id;

      actions.append(approve, reject);
      card.append(heading, description, location, note, actions);
      pendingContainer.append(card);
    });
  }

  const claimsContainer = $("#claims-list");
  claimsContainer.replaceChildren();

  if (!state.claims.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Заявок на перевірці немає.";
    claimsContainer.append(empty);
  } else {
    state.claims.forEach((claim) => {
      const item = state.items.find((candidate) => candidate.id === claim.itemId);
      const card = document.createElement("article");
      card.className = "claim-card";

      const heading = document.createElement("h3");
      heading.textContent = `Заявка #${claim.id} · ${claim.status === "pending" ? "На перевірці" : claim.status}`;

      const itemLine = document.createElement("p");
      itemLine.textContent = item ? `Річ: Оголошення #${item.id}` : `Річ: #${claim.itemId}`;

      const detail = document.createElement("p");
      detail.className = "muted";
      const claimDetail = CLAIM_DETAILS.get(claim.id);
      detail.textContent = claimDetail
        ? `Перевірочна деталь у поточній сесії: ${claimDetail}`
        : "Перевірочна деталь не збережена в поточній сесії.";

      card.append(heading, itemLine, detail);

      if (claim.status === "pending") {
        const actions = document.createElement("div");
        actions.className = "queue-actions";

        const approve = document.createElement("button");
        approve.type = "button";
        approve.className = "button primary small";
        approve.textContent = "Підтвердити";
        approve.dataset.approveClaim = claim.id;

        const reject = document.createElement("button");
        reject.type = "button";
        reject.className = "button danger small";
        reject.textContent = "Відхилити";
        reject.dataset.rejectClaim = claim.id;

        actions.append(approve, reject);
        card.append(actions);
      }

      if (claim.status === "approved" && item && item.status === "approved") {
        const actions = document.createElement("div");
        actions.className = "queue-actions";
        const returned = document.createElement("button");
        returned.type = "button";
        returned.className = "button small";
        returned.textContent = "Позначити повернено";
        returned.dataset.returnItem = item.id;
        returned.dataset.claimId = claim.id;
        actions.append(returned);
        card.append(actions);
      }

      claimsContainer.append(card);
    });
  }
}

function moderateItem(itemId, status) {
  const item = state.items.find((candidate) => candidate.id === itemId);
  if (!item) return;
  item.status = status;
  saveState();
  renderModeratorQueue();
  renderFeed();
  showToast(status === "approved"
    ? `Оголошення ${itemId} схвалено.`
    : `Оголошення ${itemId} відхилено.`);
}

function moderateClaim(claimId, status) {
  const claim = state.claims.find((candidate) => candidate.id === claimId);
  if (!claim) return;
  claim.status = status;

  if (status === "rejected") {
    CLAIM_DETAILS.delete(claimId);
  }

  saveState();
  renderModeratorQueue();
  showToast(status === "approved"
    ? `Заявка ${claimId} підтверджена. Фізична видача ще не відбулася.`
    : `Заявка ${claimId} відхилена.`);
}

function markReturned(itemId, claimId) {
  const item = state.items.find((candidate) => candidate.id === itemId);
  if (!item) return;
  item.status = "returned";

  const claim = state.claims.find((candidate) => candidate.id === claimId);
  if (claim) claim.status = "returned";

  CLAIM_DETAILS.delete(claimId);
  saveState();
  renderModeratorQueue();
  renderFeed();
  showToast(`Річ ${itemId} позначена поверненою. Перевірочна деталь видалена.`);
}

function bindEvents() {
  $$("[data-view]").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });

  $("#role-select").addEventListener("change", (event) => {
    if (event.target.value === "moderator") {
      switchView("moderator");
    } else {
      switchView("feed");
    }
  });

  $("#category-filter").addEventListener("change", renderFeed);
  $("#reset-filter").addEventListener("click", () => {
    $("#category-filter").value = "all";
    renderFeed();
  });

  $("#found-form").addEventListener("submit", handleFoundSubmit);
  $("#lost-form").addEventListener("submit", handleLostSubmit);
  $("#claim-form").addEventListener("submit", submitClaim);

  $("#found-photo").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    const preview = $("#photo-preview");
    const submitButton = $("#found-form button[type='submit']");

    photoPreviewReady = false;
    preview.hidden = true;
    preview.removeAttribute("data-preview");

    if (!file) {
      photoPreviewProcessing = false;
      submitButton.disabled = false;
      return;
    }

    photoPreviewProcessing = true;
    submitButton.disabled = true;

    try {
      const dataUrl = await createFilePreview(file);
      preview.src = dataUrl;
      preview.dataset.preview = dataUrl;
      preview.hidden = false;
      photoPreviewReady = true;
    } catch (error) {
      event.target.value = "";
      preview.hidden = true;
      preview.removeAttribute("data-preview");
      $("#found-errors").textContent = error.message;
    } finally {
      photoPreviewProcessing = false;
      submitButton.disabled = false;
    }
  });

  $("#close-claim").addEventListener("click", () => $("#claim-dialog").close());

  $("#items-grid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-claim-item]");
    if (button) openClaimDialog(button.dataset.claimItem);
  });

  $("#pending-items").addEventListener("click", (event) => {
    const approveButton = event.target.closest("[data-approve-item]");
    const rejectButton = event.target.closest("[data-reject-item]");
    if (approveButton) moderateItem(approveButton.dataset.approveItem, "approved");
    if (rejectButton) moderateItem(rejectButton.dataset.rejectItem, "rejected");
  });

  $("#claims-list").addEventListener("click", (event) => {
    const approveButton = event.target.closest("[data-approve-claim]");
    const rejectButton = event.target.closest("[data-reject-claim]");
    const returnButton = event.target.closest("[data-return-item]");

    if (approveButton) moderateClaim(approveButton.dataset.approveClaim, "approved");
    if (rejectButton) moderateClaim(rejectButton.dataset.rejectClaim, "rejected");
    if (returnButton) markReturned(returnButton.dataset.returnItem, returnButton.dataset.claimId);
  });
}

loadState();
bindEvents();
renderFeed();
switchView("feed");
