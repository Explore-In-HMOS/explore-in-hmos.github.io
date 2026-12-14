(() => {
  const q = document.getElementById("q");
  const results = document.getElementById("results");
  const browse = document.getElementById("browse");
  const chips = [...document.querySelectorAll(".chip")];
  let platform = "all";

  const apply = () => {
    if (!results) return;
    const text = (q.value || "").trim().toLowerCase();
    const words = text.split(/\s+/).filter(Boolean);
    const active = words.length > 0 || platform !== "all";
    results.hidden = !active;
    browse.hidden = active;
    if (!active) return;
    let shown = 0;
    results.querySelectorAll(".card").forEach((card) => {
      const hay = card.dataset.search;
      const ok = (platform === "all" || card.dataset.platform === platform) && words.every((w) => hay.includes(w));
      card.hidden = !ok;
      if (ok) shown++;
    });
    document.getElementById("results-title").textContent = shown === 1 ? "1 sample" : `${shown} samples`;
    results.querySelector(".none").hidden = shown > 0;
  };

  if (q) {
    q.addEventListener("input", apply);
    const initial = new URLSearchParams(location.search).get("q");
    if (initial) {
      q.value = initial;
      apply();
    }
  }
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      platform = chip.dataset.filter;
      chips.forEach((c) => c.classList.toggle("on", c === chip));
      apply();
    }),
  );

  document.querySelectorAll(".clone").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.querySelector("span").textContent = "Copied";
        setTimeout(() => (btn.querySelector("span").textContent = "Copy"), 1600);
      } catch {
        btn.querySelector("span").textContent = "Select and copy";
      }
    }),
  );
})();
