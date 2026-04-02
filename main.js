const form = document.querySelector("#feedback-form");
const rating = document.querySelector('input[name="rating"]');
const energy = document.querySelector('input[name="energy"]');
const ratingOutput = document.querySelector("#rating-output");
const meterFill = document.querySelector("#meter-fill");
const cursorOrb = document.querySelector("#cursor-orb");
const formPanel = document.querySelector(".form-panel");
const revealItems = document.querySelectorAll(".reveal");

const setRatingState = () => {
  if (!ratingOutput || !meterFill) {
    return;
  }

  const ratingValue = Number(rating?.value ?? 1);
  const energyValue = Number(energy?.value ?? 1);
  const combinedValue = Math.round((10 - ((ratingValue - 1 + (energyValue - 1)) / 2)) * 10) / 10;
  ratingOutput.textContent = `${combinedValue} / 10`;
  meterFill.style.width = `${combinedValue * 10}%`;
};

if (rating) {
  setRatingState();
  rating.addEventListener("input", () => {
    setRatingState();
  });
}

if (energy) {
  energy.addEventListener("input", () => {
    setRatingState();
  });
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    form.reset();
    if (rating) {
      rating.value = "1";
    }
    if (energy) {
      energy.value = "1";
    }
    setRatingState();
  });
}

if (formPanel && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  formPanel.addEventListener("pointermove", (event) => {
    const rect = formPanel.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 100;
    const y = (event.clientY - rect.top) / rect.height * 100;
    formPanel.style.setProperty("--spot-x", `${x}%`);
    formPanel.style.setProperty("--spot-y", `${y}%`);
  });

  formPanel.addEventListener("pointerleave", () => {
    formPanel.style.setProperty("--spot-x", "50%");
    formPanel.style.setProperty("--spot-y", "20%");
  });
}

const initCursorOrb = () => {
  if (!cursorOrb) {
    return;
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  if (reducedMotion || coarsePointer) {
    return;
  }
  document.body.classList.add("cursor-active");
  let currentX = window.innerWidth / 2;
  let currentY = window.innerHeight / 2;
  let targetX = currentX;
  let targetY = currentY;
  const tick = () => {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    cursorOrb.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    window.requestAnimationFrame(tick);
  };
  window.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
  });
  window.addEventListener("mouseenter", () => {
    cursorOrb.style.opacity = "1";
  });
  window.addEventListener("mouseleave", () => {
    cursorOrb.style.opacity = "0";
  });
  document.querySelectorAll("button, input, textarea, label, .chip, .toggle").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursorOrb.classList.add("is-hovering");
    });
    element.addEventListener("mouseleave", () => {
      cursorOrb.classList.remove("is-hovering");
    });
  });
  window.requestAnimationFrame(tick);
};

initCursorOrb();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  },
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});
