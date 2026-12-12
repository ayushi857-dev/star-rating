    const LABELS = ["", "Terrible 😞", "Bad 😕", "Okay 😐", "Good 🙂", "Excellent 🤩"];
    const starsEl = document.getElementById("stars");
    const label = document.getElementById("label");
    const submit = document.getElementById("submit");
    let value = 0;

    for (let i = 1; i <= 5; i++) {
      const b = document.createElement("button");
      b.className = "star";
      b.textContent = "★";
      b.setAttribute("aria-label", i + " stars");
      b.dataset.v = i;
      starsEl.appendChild(b);
    }

    function paint(n) {
      starsEl.querySelectorAll(".star").forEach((s, idx) => s.classList.toggle("on", idx < n));
    }

    starsEl.addEventListener("mouseover", e => {
      const s = e.target.closest(".star");
      if (s) paint(+s.dataset.v);
    });
    starsEl.addEventListener("mouseleave", () => paint(value));

    starsEl.addEventListener("click", e => {
      const s = e.target.closest(".star");
      if (!s) return;
      value = +s.dataset.v;
      paint(value);
      label.textContent = LABELS[value];
      submit.disabled = false;
      // Pop animation and ripple ring on the picked star
      s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop");
      const ring = document.createElement("span");
      ring.className = "ring";
      ring.style.left = s.offsetLeft + "px";
      ring.style.top = s.offsetTop + "px";
      starsEl.appendChild(ring);
      setTimeout(() => ring.remove(), 600);
    });

    submit.addEventListener("click", () => {
      document.getElementById("thanks").classList.add("show");
      submit.disabled = true;
      submit.textContent = "Submitted";
      document.getElementById("count").textContent = `You rated ${value}★`;
    });
  
