/* ==========================================================================
   TasteVille Restaurant Interactive Script
   - Mobile Navigation Toggle
   - Menu Category Filtering
   - Customer Feedback Form Validation
   - DOM Manipulation for Submitted Feedback Cards
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Menu Category Filter Tabs
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuRows = document.querySelectorAll("#menu-table tbody tr");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.category;

      filterButtons.forEach((btn) => {
        const isSelected = btn === button;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      menuRows.forEach((row) => {
        const rowCategory = row.dataset.category;
        const shouldShow =
          selectedCategory === "all" || rowCategory === selectedCategory;
        row.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. Customer Feedback Form Validation & DOM Rendering
     ------------------------------------------------------------------------ */
  const feedbackForm = document.getElementById("feedback-form");
  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const foodSelect = document.getElementById("food-item");
  const ratingInputs = document.querySelectorAll('input[name="rating"]');
  const messageInput = document.getElementById("feedback-message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const foodError = document.getElementById("food-error");
  const ratingError = document.getElementById("rating-error");
  const messageError = document.getElementById("message-error");
  const ratingHint = document.getElementById("rating-hint");

  const formSuccessBanner = document.getElementById("form-success");
  const feedbackList = document.getElementById("feedback-list");
  const emptyFeedbackNote = document.getElementById("empty-feedback-note");
  const feedbackCountBadge = document.getElementById("feedback-count");

  let feedbackCount = 0;

  const ratingDescriptions = {
    "1": "1 out of 5 stars — Poor",
    "2": "2 out of 5 stars — Fair",
    "3": "3 out of 5 stars — Good",
    "4": "4 out of 5 stars — Very Good",
    "5": "5 out of 5 stars — Excellent"
  };

  function getSelectedRating() {
    const checked = document.querySelector('input[name="rating"]:checked');
    return checked ? Number(checked.value) : 0;
  }

  function setFieldError(inputEl, errorEl, message) {
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (inputEl) {
      if (message) {
        inputEl.classList.add("input-error");
        inputEl.setAttribute("aria-invalid", "true");
      } else {
        inputEl.classList.remove("input-error");
        inputEl.removeAttribute("aria-invalid");
      }
    }
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      setFieldError(nameInput, nameError, "Please enter your name.");
      return false;
    }
    if (value.length < 3) {
      setFieldError(
        nameInput,
        nameError,
        "Name must contain at least 3 characters."
      );
      return false;
    }
    setFieldError(nameInput, nameError, "");
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!value) {
      setFieldError(emailInput, emailError, "Please enter your email address.");
      return false;
    }
    if (!emailPattern.test(value)) {
      setFieldError(
        emailInput,
        emailError,
        "Please enter a valid email address (e.g., name@example.com)."
      );
      return false;
    }
    setFieldError(emailInput, emailError, "");
    return true;
  }

  function validateFoodItem() {
    if (!foodSelect.value) {
      setFieldError(foodSelect, foodError, "Please select a food item.");
      return false;
    }
    setFieldError(foodSelect, foodError, "");
    return true;
  }

  function validateRating() {
    const rating = getSelectedRating();
    if (rating < 1 || rating > 5) {
      ratingError.textContent = "Please select a rating from 1 to 5 stars.";
      return false;
    }
    ratingError.textContent = "";
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      setFieldError(
        messageInput,
        messageError,
        "Please enter your feedback message."
      );
      return false;
    }
    if (value.length < 10) {
      setFieldError(
        messageInput,
        messageError,
        "Feedback message must contain at least 10 characters."
      );
      return false;
    }
    setFieldError(messageInput, messageError, "");
    return true;
  }

  function formatSubmissionDate(date) {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function buildStarSpan(rating) {
    const starsSpan = document.createElement("span");
    starsSpan.className = "feedback-stars";
    starsSpan.setAttribute("aria-label", `${rating} out of 5 stars`);

    const filled = document.createTextNode("\u2605".repeat(rating));
    starsSpan.appendChild(filled);

    if (rating < 5) {
      const emptySpan = document.createElement("span");
      emptySpan.className = "star-empty";
      emptySpan.textContent = "\u2605".repeat(5 - rating);
      starsSpan.appendChild(emptySpan);
    }

    return starsSpan;
  }

  function appendFeedbackCard({ name, foodItem, rating, message, submittedAt }) {
    if (emptyFeedbackNote) {
      emptyFeedbackNote.hidden = true;
    }

    const card = document.createElement("article");
    card.className = "feedback-card";

    // Header: Customer Name + Date
    const cardHeader = document.createElement("div");
    cardHeader.className = "feedback-card-header";

    const authorHeading = document.createElement("h4");
    authorHeading.className = "feedback-author";
    authorHeading.textContent = name;

    const dateEl = document.createElement("time");
    dateEl.className = "feedback-date";
    dateEl.dateTime = submittedAt.toISOString();
    dateEl.textContent = formatSubmissionDate(submittedAt);

    cardHeader.appendChild(authorHeading);
    cardHeader.appendChild(dateEl);

    // Meta: Food Item + Star Rating
    const cardMeta = document.createElement("div");
    cardMeta.className = "feedback-card-meta";

    const dishTag = document.createElement("span");
    dishTag.className = "feedback-dish-tag";
    dishTag.textContent = foodItem;

    const starsEl = buildStarSpan(rating);

    cardMeta.appendChild(dishTag);
    cardMeta.appendChild(starsEl);

    // Body: Feedback Message
    const messageEl = document.createElement("p");
    messageEl.className = "feedback-card-message";
    messageEl.textContent = message;

    card.appendChild(cardHeader);
    card.appendChild(cardMeta);
    card.appendChild(messageEl);

    feedbackList.appendChild(card);

    feedbackCount += 1;
    if (feedbackCountBadge) {
      feedbackCountBadge.textContent =
        feedbackCount === 1 ? "1 review" : `${feedbackCount} reviews`;
    }
  }

  // Clear inline errors as user updates fields
  nameInput.addEventListener("input", () => {
    formSuccessBanner.hidden = true;
    if (nameError.textContent) validateName();
  });

  emailInput.addEventListener("input", () => {
    formSuccessBanner.hidden = true;
    if (emailError.textContent) validateEmail();
  });

  foodSelect.addEventListener("change", () => {
    formSuccessBanner.hidden = true;
    if (foodError.textContent) validateFoodItem();
  });

  ratingInputs.forEach((radio) => {
    radio.addEventListener("change", () => {
      formSuccessBanner.hidden = true;
      if (ratingHint) {
        ratingHint.textContent =
          ratingDescriptions[radio.value] || "Select 1 to 5 stars";
      }
      if (ratingError.textContent) validateRating();
    });
  });

  messageInput.addEventListener("input", () => {
    formSuccessBanner.hidden = true;
    if (messageError.textContent) validateMessage();
  });

  // Form Submission Handler
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formSuccessBanner.hidden = true;

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isFoodValid = validateFoodItem();
    const isRatingValid = validateRating();
    const isMessageValid = validateMessage();

    if (
      !isNameValid ||
      !isEmailValid ||
      !isFoodValid ||
      !isRatingValid ||
      !isMessageValid
    ) {
      // Focus the first invalid field for accessibility
      if (!isNameValid) nameInput.focus();
      else if (!isEmailValid) emailInput.focus();
      else if (!isFoodValid) foodSelect.focus();
      else if (!isRatingValid) document.getElementById("star-5").focus();
      else if (!isMessageValid) messageInput.focus();
      return;
    }

    const entry = {
      name: nameInput.value.trim(),
      foodItem: foodSelect.value,
      rating: getSelectedRating(),
      message: messageInput.value.trim(),
      submittedAt: new Date()
    };

    appendFeedbackCard(entry);

    // Reset form and helper state after valid submission
    feedbackForm.reset();
    if (ratingHint) {
      ratingHint.textContent = "Select 1 to 5 stars";
    }
    setFieldError(nameInput, nameError, "");
    setFieldError(emailInput, emailError, "");
    setFieldError(foodSelect, foodError, "");
    ratingError.textContent = "";
    setFieldError(messageInput, messageError, "");

    formSuccessBanner.hidden = false;
  });
});
