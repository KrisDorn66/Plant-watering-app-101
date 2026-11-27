// ============================================================
// app.js — what your site DOES.
// Plain JavaScript, no libraries, no installs.
// It uses STARTUP and LISTINGS from data.js (loaded first).
// ============================================================

(function () {
  "use strict";

  const hailHealthToast = document.getElementById("hail-health-toast");
  const maxHailHealthDisplays = 3;
  let hailHealthDisplayCount = 0;
  let hailHealthTimer = null;
  let toastReleaseTimer = null;
  const delayedClicks = new WeakSet();

  function showHailAndHealth() {
    if (hailHealthDisplayCount >= maxHailHealthDisplays) {
      return;
    }

    hailHealthDisplayCount += 1;
    window.clearTimeout(hailHealthTimer);
    window.clearTimeout(toastReleaseTimer);
    hailHealthToast.classList.add("is-visible");
    hailHealthToast.setAttribute("aria-hidden", "false");
    hailHealthTimer = window.setTimeout(function () {
      hailHealthToast.classList.remove("is-visible");
      toastReleaseTimer = window.setTimeout(function () {
        hailHealthToast.setAttribute("aria-hidden", "true");
      }, 180);
    }, 1000);
  }

  document.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    const pageLink = event.target.closest("a.button, nav a, .brand");

    if (button && !delayedClicks.has(button) && hailHealthDisplayCount < maxHailHealthDisplays) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showHailAndHealth();
      delayedClicks.add(button);
      window.setTimeout(function () {
        if (button.isConnected) {
          button.click();
          delayedClicks.delete(button);
        } else {
          delayedClicks.delete(button);
        }
      }, 1000);
      return;
    }

    if (button && delayedClicks.has(button)) {
      return;
    }

    if (pageLink && !delayedClicks.has(pageLink) && hailHealthDisplayCount < maxHailHealthDisplays) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showHailAndHealth();
      const destination = pageLink.getAttribute("href");
      delayedClicks.add(pageLink);
      window.setTimeout(function () {
        delayedClicks.delete(pageLink);
        if (destination) {
          window.location.hash = destination;
        }
      }, 1000);
    }
  }, true);

  // ----------------------------------------------------------
  // 1. Saving things in the browser (localStorage).
  //    This only remembers things on THIS browser on THIS device.
  //    Your teammates and your customers will NOT see it.
  //    A real product would need a server and a database for that.
  // ----------------------------------------------------------
  const storage = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        return fallback; // storage blocked or broken: just carry on
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    }
  };

  let savedIds = storage.get("savedIds", []);
  if (!Array.isArray(savedIds)) {
    savedIds = [];
  }
  let savedFeedback = "";

  // ----------------------------------------------------------
  // 2. Put the startup's name and pitch on the page.
  // ----------------------------------------------------------
  document.title = STARTUP.name;
  document.getElementById("brand-name").textContent = STARTUP.name;
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;

  // ----------------------------------------------------------
  // 3. Views: show one section at a time, based on the #link in the address bar.
  // ----------------------------------------------------------
  function showView() {
    const requested = (window.location.hash || "#home").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) {
      return view.id === requested;
    });
    const current = exists ? requested : "home";

    views.forEach(function (view) {
      view.hidden = view.id !== current;
    });

    document.querySelectorAll("nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showView);

  // ----------------------------------------------------------
  // 4. Explore page: build one card per listing.
  //    We use textContent (not innerHTML) so text is always shown
  //    as text — a basic security habit.
  // ----------------------------------------------------------
  const grid = document.getElementById("listing-grid");
  const searchBox = document.getElementById("search-box");
  const dateFilter = document.getElementById("date-filter");
  const emptyMessage = document.getElementById("empty-message");
  const savedCount = document.getElementById("saved-count");
  const tripForm = document.getElementById("trip-form");
  const postFeedback = document.getElementById("post-feedback");
  const reviewForm = document.getElementById("review-form");
  const reviewFeedback = document.getElementById("review-feedback");
  const reviewGrid = document.getElementById("review-grid");
  const reviewEmpty = document.getElementById("review-empty");
  const storedTrips = storage.get("driverTrips", []);
  const driverTrips = Array.isArray(storedTrips) ? storedTrips.filter(function (item) {
    return item && typeof item.id === "string" &&
      typeof item.name === "string" &&
      typeof item.category === "string" &&
      typeof item.description === "string";
  }) : [];
  const storedReviews = storage.get("riderReviews", []);
  const submittedReviews = Array.isArray(storedReviews) ? storedReviews.filter(function (item) {
    return item && typeof item.id === "string" &&
      typeof item.driver === "string" &&
      typeof item.route === "string" &&
      typeof item.rating === "number" && item.rating >= 1 && item.rating <= 5 &&
      typeof item.text === "string";
  }) : [];
  const riderReviews = RIDER_REVIEWS.concat(submittedReviews);

  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const photo = Object.prototype.hasOwnProperty.call(VEHICLE_PHOTOS, item.vehicleModel)
      ? VEHICLE_PHOTOS[item.vehicleModel]
      : null;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.category;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const text = document.createElement("p");
    text.textContent = item.description;

    if (item.origin && item.destination && item.departure) {
      const tripDetails = document.createElement("p");
      tripDetails.className = "muted";
      const departureDate = new Date(item.departure.length === 10
        ? item.departure + "T00:00:00"
        : item.departure);
      tripDetails.textContent = item.origin + " to " + item.destination + " · " +
        departureDate.toLocaleDateString();
      card.append(tripDetails);
    }

    const isSaved = savedIds.indexOf(item.id) !== -1;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.textContent = isSaved ? "Saved ✓" : "Save";
    button.setAttribute("aria-pressed", isSaved ? "true" : "false");
    button.addEventListener("click", function () {
      toggleSaved(item.id, button);
    });

    if (photo) {
      const figure = document.createElement("figure");
      figure.className = "vehicle-photo";

      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = "Illustrative photo of a " + item.vehicleModel;
      image.loading = "lazy";
      image.decoding = "async";

      const caption = document.createElement("figcaption");
      caption.append("Illustrative photo, resized/cropped: ");

      const sourceLink = document.createElement("a");
      sourceLink.href = photo.source;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      sourceLink.textContent = photo.credit;
      caption.append(sourceLink, document.createTextNode(" · "));

      if (photo.licenseUrl) {
        const licenseLink = document.createElement("a");
        licenseLink.href = photo.licenseUrl;
        licenseLink.target = "_blank";
        licenseLink.rel = "noopener noreferrer";
        licenseLink.textContent = photo.license;
        caption.append(licenseLink);
      } else {
        caption.append(photo.license);
      }

      figure.append(image, caption);
      card.append(figure);
    } else {
      const car = document.createElement("span");
      car.className = "listing-car";
      car.textContent = "🚙";
      car.setAttribute("aria-hidden", "true");
      card.append(car);
    }

    card.append(tag, title, text, button);
    return card;
  }

  function toggleSaved(id, button) {
    const isSaving = savedIds.indexOf(id) === -1;
    if (isSaving) {
      savedIds.push(id);
    } else {
      savedIds = savedIds.filter(function (savedId) { return savedId !== id; });
    }
    const persisted = storage.set("savedIds", savedIds);
    button.textContent = isSaving ? "Saved ✓" : "Save";
    button.setAttribute("aria-pressed", isSaving ? "true" : "false");
    savedFeedback = persisted
      ? (isSaving ? "Ride saved." : "Ride removed from saved rides.")
      : "Ride updated for this visit, but browser storage is unavailable.";
    updateSavedCount();
  }

  function updateSavedCount() {
    if (savedIds.length === 0) {
      savedCount.textContent = savedFeedback || "Tap Save on anything you like.";
      return;
    }

    const rideLabel = savedIds.length === 1 ? "ride" : "rides";
    const summary = "You've saved " + savedIds.length + " " + rideLabel + " on this device.";
    savedCount.textContent = savedFeedback ? savedFeedback + " " + summary : summary;
  }

  function renderListings() {
    const query = searchBox.value.trim().toLowerCase();
    const selectedDate = dateFilter.value;
    const matches = driverTrips.concat(LISTINGS).filter(function (item) {
      const route = [item.origin, item.destination].filter(Boolean).join(" to ").toLowerCase();
      const text = [item.name, item.category, item.description, route].join(" ").toLowerCase();
      const routeMatches = text.indexOf(query) !== -1;
      const tripDate = typeof item.departure === "string" ? item.departure.slice(0, 10) : "";
      const dateMatches = !selectedDate || tripDate === selectedDate;
      return routeMatches && dateMatches;
    });

    grid.replaceChildren.apply(grid, matches.map(makeCard));
    emptyMessage.hidden = matches.length > 0;
    updateSavedCount();
  }

  searchBox.addEventListener("input", renderListings);
  dateFilter.addEventListener("input", renderListings);

  tripForm.addEventListener("submit", function (event) {
    event.preventDefault();
    postFeedback.textContent = "";

    const formData = new FormData(tripForm);
    const driver = formData.get("driver").trim();
    const licenceClass = formData.get("licenceClass").trim();
    const vehicle = formData.get("vehicle").trim();
    const origin = formData.get("origin").trim();
    const destination = formData.get("destination").trim();
    const departure = formData.get("departure");
    const seats = Number(formData.get("seats"));
    const fare = Number(formData.get("fare"));
    const notes = formData.get("notes").trim();
    const vehicleModel = Object.keys(VEHICLE_PHOTOS).find(function (model) {
      return vehicle.toLowerCase().indexOf(model.toLowerCase()) !== -1;
    });
    const fareText = fare.toFixed(2).replace(/\.?0+$/, "");
    const trip = {
      id: "driver-" + Date.now(),
      name: "Ride to " + destination + " with " + driver,
      category: destination,
      origin: origin,
      destination: destination,
      departure: departure,
      vehicleModel: vehicleModel || null,
      description: origin + " to " + destination + " · " +
        new Date(departure).toLocaleString() + " · " + vehicle + " · " +
        licenceClass + " licence · " +
        seats + (seats === 1 ? " seat" : " seats") + " · $" + fareText + " per rider" +
        (notes ? " · " + notes : "")
    };
    const updatedTrips = [trip].concat(driverTrips);

    if (!storage.set("driverTrips", updatedTrips)) {
      postFeedback.textContent = "Could not save your trip in this browser. Check your browser storage settings and try again.";
      return;
    }

    driverTrips.unshift(trip);
    tripForm.reset();
    postFeedback.textContent = "Trip posted on this browser. It is now listed on the Explore page.";
    renderListings();
  });

  function makeReviewCard(review) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = "Review for " + review.driver;

    const route = document.createElement("p");
    route.className = "tag";
    route.textContent = review.route;

    const rating = document.createElement("p");
    rating.className = "review-rating";
    rating.setAttribute("role", "img");
    rating.setAttribute("aria-label", review.rating + " out of 5 stars");
    rating.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

    const text = document.createElement("p");
    text.textContent = review.text;

    card.append(title, route, rating, text);
    return card;
  }

  function renderReviews() {
    reviewGrid.replaceChildren.apply(reviewGrid, riderReviews.map(makeReviewCard));
    reviewEmpty.hidden = riderReviews.length > 0;
  }

  reviewForm.addEventListener("submit", function (event) {
    event.preventDefault();
    reviewFeedback.textContent = "";

    const formData = new FormData(reviewForm);
    const review = {
      id: "review-" + Date.now(),
      driver: formData.get("driver").trim(),
      route: formData.get("route").trim(),
      rating: Number(formData.get("rating")),
      text: formData.get("text").trim()
    };
    const updatedReviews = [review].concat(submittedReviews);

    if (!storage.set("riderReviews", updatedReviews)) {
      reviewFeedback.textContent = "Could not save your review in this browser. Check your browser storage settings and try again.";
      return;
    }

    submittedReviews.unshift(review);
    riderReviews.unshift(review);
    reviewForm.reset();
    reviewFeedback.textContent = "Review saved in this browser.";
    renderReviews();
  });

  // ----------------------------------------------------------
  // 5. Start up.
  // ----------------------------------------------------------
  renderListings();
  renderReviews();
  showView();
})();
