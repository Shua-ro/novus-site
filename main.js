(function () {
  "use strict";

  // Data
  const EDITIONS = [
    {
      id: "solar",
      name: "GT-1 Solar",
      paint: "Solar Gold",
      colour: "#e2a622",
      image: "car-gold",
      character: "Warm gold, softer springs. Built for long, fast days.",
      power: "620 hp",
      sprint: "3.1 s",
      range: "540 km",
      price: "$148,000"
    },
    {
      id: "ember",
      name: "GT-1 Ember",
      paint: "Ember Orange",
      colour: "#f47c28",
      image: "car-orange",
      character: "Sharper throttle and a louder sound profile.",
      power: "640 hp",
      sprint: "3.0 s",
      range: "520 km",
      price: "$152,000"
    },
    {
      id: "lunar",
      name: "GT-1 Lunar",
      paint: "Lunar Silver",
      colour: "#a9c2c6",
      image: "car-silver",
      character: "The grand tourer. Quietest cabin, longest range.",
      power: "580 hp",
      sprint: "3.4 s",
      range: "600 km",
      price: "$139,000"
    },
    {
      id: "neon",
      name: "GT-1 Neon",
      paint: "Neon Pink",
      colour: "#e83896",
      image: "car-pink",
      character: "Lighter forged wheels and quicker steering.",
      power: "660 hp",
      sprint: "2.9 s",
      range: "500 km",
      price: "$158,000"
    },
    {
      id: "pulse",
      name: "GT-1 Pulse",
      paint: "Pulse Blue",
      colour: "#3e86fa",
      image: "car-blue",
      character: "The flagship, with every performance option as standard.",
      power: "700 hp",
      sprint: "2.7 s",
      range: "480 km",
      price: "$169,000"
    }
  ];

  const COLOUR_TOUR_DELAY_MS = 5000;

  const SPEC_COUNT_DURATION_MS = 650;
  const TABLE_COUNT_DURATION_MS = 1100;

  // Helpers
  const page = document.documentElement;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getById(id) {
    return document.getElementById(id);
  }

  function escapeHtml(text) {
    const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(text).replace(/[&<>"']/g, function (character) {
      return replacements[character];
    });
  }

  function findEdition(editionId) {
    return EDITIONS.find(function (edition) {
      return edition.id === editionId;
    });
  }

  function carImagePath(edition) {
    return "assets/" + edition.image + ".webp";
  }

  function restartAnimation(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  }

  page.classList.add("js");

  // Counting numbers
  function parseFigure(text) {
    const match = /^(\D*)([\d,.]+)(.*)$/.exec(text);
    if (!match) {
      return null;
    }
    const digits = match[2].replace(/,/g, "");
    return {
      prefix: match[1],
      value: parseFloat(digits),
      decimals: (digits.split(".")[1] || "").length,
      usesCommas: match[2].includes(","),
      suffix: match[3]
    };
  }

  function formatFigure(figure, value) {
    let number = value.toFixed(figure.decimals);
    if (figure.usesCommas) {
      number = Number(number).toLocaleString("en-US");
    }
    return figure.prefix + number + figure.suffix;
  }

  function countTo(element, startValue, finalText, durationMs) {
    const figure = parseFigure(finalText);
    cancelAnimationFrame(element.countingFrame);

    if (!figure || isNaN(startValue)) {
      element.textContent = finalText;
      return;
    }

    const startTime = performance.now();

    function drawFrame() {
      const progress = Math.min(1, (performance.now() - startTime) / durationMs);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      if (progress < 1) {
        element.textContent = formatFigure(figure, startValue + (figure.value - startValue) * easedProgress);
        element.countingFrame = requestAnimationFrame(drawFrame);
      } else {
        element.textContent = finalText;
      }
    }

    drawFrame();
  }

  function zeroVersionOf(text) {
    const figure = parseFigure(text);
    return figure ? formatFigure(figure, 0) : text;
  }

  // Build the page from the data
  getById("paints").innerHTML = EDITIONS.map(function (edition) {
    const shortName = edition.name.replace("GT-1 ", "");
    return (
      '<button type="button" class="paint" role="radio" aria-checked="false"' +
      ' data-id="' + edition.id + '" style="--c:' + edition.colour + '">' +
        '<span class="dot" aria-hidden="true"></span>' +
        escapeHtml(shortName) +
        '<span class="sr"> (' + escapeHtml(edition.paint) + ")</span>" +
      "</button>"
    );
  }).join("");

  function tableNumberCell(label, value) {
    return (
      '<td class="num" data-label="' + label + '">' +
        '<span class="sr">' + value + "</span>" +
        '<span class="fig" aria-hidden="true" data-to="' + value + '">' + value + "</span>" +
      "</td>"
    );
  }

  getById("rows").innerHTML = EDITIONS.map(function (edition) {
    return (
      '<tr data-id="' + edition.id + '" style="--c:' + edition.colour + '">' +
        '<td class="ed"><span>' + escapeHtml(edition.name) + "</span><small>" + escapeHtml(edition.paint) + "</small></td>" +
        '<td class="char">' + escapeHtml(edition.character) + "</td>" +
        tableNumberCell("Power", edition.power) +
        tableNumberCell("0–100 km/h", edition.sprint) +
        tableNumberCell("Range", edition.range) +
        tableNumberCell("From", edition.price) +
        '<td class="go">' +
          '<button type="button" data-show="' + edition.id + '">' +
            'View this car<span class="sr"> (' + escapeHtml(edition.name) + ")</span>" +
          "</button>" +
        "</td>" +
      "</tr>"
    );
  }).join("");

  getById("f-edition").innerHTML =
    EDITIONS.map(function (edition) {
      return '<option value="' + edition.id + '">' + escapeHtml(edition.name + ", " + edition.paint) + "</option>";
    }).join("") +
    '<option value="undecided">Not sure yet</option>';

  EDITIONS.forEach(function (edition) {
    const picture = new Image();
    picture.src = carImagePath(edition);
  });

  // Showroom
  const carPictureA = getById("car-a");
  const carPictureB = getById("car-b");
  const lightSweep = getById("sweep");

  let currentEdition = null;
  let visibleCarPicture = carPictureA;

  function showEdition(editionId, reason) {
    const edition = findEdition(editionId) || EDITIONS[0];
    if (edition === currentEdition) {
      return;
    }
    const isFirstEdition = currentEdition === null;
    currentEdition = edition;

    let incoming = visibleCarPicture === carPictureA ? carPictureB : carPictureA;
    let outgoing = visibleCarPicture;
    if (isFirstEdition) {
      incoming = carPictureA;
      outgoing = carPictureB;
    }

    incoming.src = carImagePath(edition);
    incoming.alt = "The NOVUS " + edition.name + " in " + edition.paint.toLowerCase().replace(/^\w+ /, "");
    incoming.removeAttribute("aria-hidden");
    incoming.classList.remove("was-on");
    incoming.classList.add("is-on");

    outgoing.alt = "";
    outgoing.setAttribute("aria-hidden", "true");
    if (outgoing !== incoming) {
      outgoing.classList.remove("is-on");
      outgoing.classList.add("was-on");
    }
    visibleCarPicture = incoming;

    page.style.setProperty("--paint", edition.colour);

    lightSweep.style.setProperty("--car", "url(" + carImagePath(edition) + ")");
    if (!isFirstEdition && !prefersReducedMotion) {
      restartAnimation(lightSweep, "go");
    }

    getById("now-name").textContent = edition.name;
    updateSpec(getById("now-power"), edition.power, isFirstEdition);
    updateSpec(getById("now-sprint"), edition.sprint, isFirstEdition);
    updateSpec(getById("now-range"), edition.range, isFirstEdition);

    document.querySelectorAll(".paint").forEach(function (paintButton) {
      const isChosen = paintButton.dataset.id === edition.id;
      paintButton.setAttribute("aria-checked", isChosen);
      paintButton.tabIndex = isChosen ? 0 : -1;
    });

    document.querySelectorAll("#rows tr").forEach(function (row) {
      row.classList.toggle("on", row.dataset.id === edition.id);
    });
    getById("f-edition").value = edition.id;

    if (reason === "user") {
      try {
        history.replaceState(null, "", "?edition=" + edition.id + location.hash);
      } catch (error) {}
    }

    if (colourTour.isOn) {
      restartColourTour();
    }
  }

  function updateSpec(element, newText, showInstantly) {
    if (showInstantly || prefersReducedMotion) {
      element.textContent = newText;
      return;
    }
    countTo(element, parseFloat(element.textContent), newText, SPEC_COUNT_DURATION_MS);
  }

  // Colour tour
  const picker = document.querySelector(".picker");
  const tourButton = getById("autoplay");

  const colourTour = {
    isOn: false,
    timerId: 0,
    timeLeftMs: COLOUR_TOUR_DELAY_MS,
    countdownStartedAt: 0,
    showroomIsVisible: true
  };

  function startColourTour() {
    colourTour.isOn = true;
    picker.classList.add("touring");
    picker.style.setProperty("--tour", COLOUR_TOUR_DELAY_MS + "ms");
    restartColourTour();
    updateTourButton();
  }

  function stopColourTour() {
    colourTour.isOn = false;
    clearTimeout(colourTour.timerId);
    picker.classList.remove("touring", "paused");
    updateTourButton();
  }

  function restartColourTour() {
    colourTour.timeLeftMs = COLOUR_TOUR_DELAY_MS;
    picker.classList.remove("paused");
    continueColourTour();
  }

  function continueColourTour() {
    clearTimeout(colourTour.timerId);

    const canRun = colourTour.isOn && colourTour.showroomIsVisible && !document.hidden;
    if (!canRun) {
      picker.classList.add("paused");
      return;
    }

    picker.classList.remove("paused");
    colourTour.countdownStartedAt = Date.now();
    colourTour.timerId = setTimeout(showNextEdition, colourTour.timeLeftMs);
  }

  function pauseColourTour() {
    if (!colourTour.isOn) {
      return;
    }
    clearTimeout(colourTour.timerId);
    const timeAlreadyShown = Date.now() - colourTour.countdownStartedAt;
    colourTour.timeLeftMs = Math.max(300, colourTour.timeLeftMs - timeAlreadyShown);
    picker.classList.add("paused");
  }

  function showNextEdition() {
    const nextIndex = (EDITIONS.indexOf(currentEdition) + 1) % EDITIONS.length;
    showEdition(EDITIONS[nextIndex].id, "tour");
  }

  function updateTourButton() {
    tourButton.textContent = colourTour.isOn ? "Pause colour tour" : "Play colour tour";
    tourButton.setAttribute("aria-pressed", colourTour.isOn ? "false" : "true");
  }

  tourButton.addEventListener("click", function () {
    if (colourTour.isOn) {
      stopColourTour();
    } else {
      startColourTour();
    }
  });

  if ("IntersectionObserver" in window) {
    const showroomWatcher = new IntersectionObserver(function (entries) {
      colourTour.showroomIsVisible = entries[0].isIntersecting;
      if (!colourTour.showroomIsVisible) {
        pauseColourTour();
      } else if (colourTour.isOn) {
        continueColourTour();
      }
    }, { threshold: 0.35 });
    showroomWatcher.observe(document.querySelector(".viewer"));
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      pauseColourTour();
    } else if (colourTour.isOn) {
      continueColourTour();
    }
  });

  // Clicks and keys
  document.addEventListener("click", function (event) {
    const paintButton = event.target.closest(".paint");
    if (paintButton) {
      stopColourTour();
      showEdition(paintButton.dataset.id, "user");
      return;
    }

    const showButton = event.target.closest("[data-show]");
    if (showButton) {
      stopColourTour();
      showEdition(showButton.dataset.show, "user");
      getById("showroom").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  });

  getById("paints").addEventListener("keydown", function (event) {
    let step = 0;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      step = 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      step = -1;
    }
    if (step === 0) {
      return;
    }

    event.preventDefault();
    stopColourTour();

    const nextIndex = (EDITIONS.indexOf(currentEdition) + step + EDITIONS.length) % EDITIONS.length;
    const nextEdition = EDITIONS[nextIndex];
    showEdition(nextEdition.id, "user");
    document.querySelector('.paint[data-id="' + nextEdition.id + '"]').focus();
  });

  // Light follows the mouse
  const showroom = document.querySelector(".viewer");
  const hasMouse = window.matchMedia("(pointer: fine)").matches;

  if (hasMouse && !prefersReducedMotion) {
    let targetX = 0;
    let targetY = 0;
    let lightX = 0;
    let lightY = 0;
    let frameId = 0;

    showroom.addEventListener("pointermove", function (event) {
      const box = showroom.getBoundingClientRect();
      const pointerX = (event.clientX - box.left) / box.width - 0.5;
      const pointerY = (event.clientY - box.top) / box.height - 0.5;
      targetX = pointerX * 16;
      targetY = pointerY * 12;
      if (!frameId) {
        frameId = requestAnimationFrame(moveLight);
      }
    });

    showroom.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
      if (!frameId) {
        frameId = requestAnimationFrame(moveLight);
      }
    });

    function moveLight() {
      lightX += (targetX - lightX) * 0.08;
      lightY += (targetY - lightY) * 0.08;

      page.style.setProperty("--px", lightX.toFixed(2) + "%");
      page.style.setProperty("--py", lightY.toFixed(2) + "%");
      page.style.setProperty("--tilt", (lightX * -0.35).toFixed(2));

      const stillMoving = Math.abs(targetX - lightX) > 0.05 || Math.abs(targetY - lightY) > 0.05;
      frameId = stillMoving ? requestAnimationFrame(moveLight) : 0;
    }
  }

  // Nav background on scroll
  const navBar = document.querySelector(".nav");
  const bannerFrame = document.querySelector(".animated-banner iframe");

  function updateNavBackground() {
    navBar.classList.toggle("solid", window.scrollY > 40);
    // The banner has its own logo, so the nav logo waits until that one scrolls away
    navBar.classList.toggle("show-brand", window.scrollY > bannerFrame.offsetHeight * 0.13);
  }

  window.addEventListener("scroll", updateNavBackground, { passive: true });
  updateNavBackground();

  // Start up
  const requestedEditionId = new URLSearchParams(location.search).get("edition");
  const linkNamesAnEdition = Boolean(findEdition(requestedEditionId));

  showEdition(linkNamesAnEdition ? requestedEditionId : "solar", "start");

  if (!linkNamesAnEdition && !prefersReducedMotion) {
    startColourTour();
  } else {
    updateTourButton();
  }

  let lightsAreOn = false;

  function turnLightsOn() {
    if (lightsAreOn) {
      return;
    }
    lightsAreOn = true;

    requestAnimationFrame(function () {
      page.classList.add("lit");
      if (!prefersReducedMotion) {
        setTimeout(function () {
          restartAnimation(lightSweep, "go");
        }, 650);
      }
    });
  }

  if (carPictureA.complete) {
    turnLightsOn();
  } else {
    carPictureA.addEventListener("load", turnLightsOn);
    carPictureA.addEventListener("error", turnLightsOn);
  }
  setTimeout(turnLightsOn, 1200);

  // Table figures count up
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const rowWatcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        rowWatcher.unobserve(entry.target);

        entry.target.querySelectorAll(".fig").forEach(function (figureElement, columnIndex) {
          const delayMs = 150 + columnIndex * 90;
          figureElement.textContent = zeroVersionOf(figureElement.dataset.to);
          setTimeout(function () {
            countTo(figureElement, 0, figureElement.dataset.to, TABLE_COUNT_DURATION_MS);
          }, delayMs);
        });
      });
    }, { threshold: 0.6 });

    document.querySelectorAll("#rows tr").forEach(function (row) {
      row.querySelectorAll(".fig").forEach(function (figureElement) {
        figureElement.textContent = zeroVersionOf(figureElement.dataset.to);
      });
      rowWatcher.observe(row);
    });
  }

  // Test drive form
  const form = getById("form");
  const nameField = getById("f-name");
  const emailField = getById("f-email");
  const formMessage = getById("form-msg");

  function looksLikeEmail(text) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameIsMissing = nameField.value.trim() === "";
    const emailIsWrong = emailField.value.trim() === "" || !looksLikeEmail(emailField.value.trim());

    nameField.setAttribute("aria-invalid", nameIsMissing);
    emailField.setAttribute("aria-invalid", emailIsWrong);

    if (nameIsMissing || emailIsWrong) {
      formMessage.classList.add("err");
      if (nameIsMissing) {
        formMessage.textContent = "Enter your full name.";
        nameField.focus();
      } else {
        formMessage.textContent = "Enter an email address like name@example.com.";
        emailField.focus();
      }
      return;
    }

    const chosenEdition = findEdition(getById("f-edition").value);
    const editionName = chosenEdition ? chosenEdition.name : "GT-1";

    formMessage.classList.remove("err");
    formMessage.textContent =
      "Request ready for the " + editionName + ". " +
      "This demo site doesn't send requests yet, so nothing has been submitted.";

    form.reset();
    getById("f-edition").value = currentEdition.id;
    nameField.removeAttribute("aria-invalid");
    emailField.removeAttribute("aria-invalid");
  });

  // Footer year
  getById("year").textContent = new Date().getFullYear();
})();
