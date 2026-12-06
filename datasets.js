// Dataset folders available to each web page.
window.DATASET_LISTS = Object.freeze({
  index: Object.freeze([
    "lucilia",
    "pollenia",
    "lucilia-neotropical"
  ]),
  editor: Object.freeze([
    "lucilia",
    "pollenia",
    "lucilia-neotropical"
  ])
});

// Guide metadata used by the chooser and the public identification page.
window.DATASET_GUIDES = Object.freeze({
  "lucilia-neotropical": Object.freeze({
    title: "Lucilia (Neotropical)",
    inDevelopment: true
  })
});

window.showDatasetChooser = function showDatasetChooser(pageKey, includeNewDataset = false) {
  const datasets = window.DATASET_LISTS?.[pageKey] || [];
  if (datasets.length < 2 && !includeNewDataset) return;

  const overlay = document.createElement("div");
  overlay.id = "dataset-chooser-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "dataset-chooser-title");
  // Keep the chooser below the site's introductory and account modals so the
  // welcome message is the first thing a new visitor sees.
  overlay.style.cssText = "position:fixed;inset:0;z-index:199000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(15,23,42,.72);font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";

  const panel = document.createElement("div");
  panel.style.cssText = "width:min(440px,100%);padding:28px;border-radius:16px;background:#fff;box-shadow:0 24px 64px rgba(0,0,0,.3);color:#1e293b";
  panel.innerHTML = '<h1 id="dataset-chooser-title" style="margin:0 0 8px;font-size:24px;line-height:1.25">Choose a dataset</h1><p style="margin:0 0 20px;color:#64748b;font-size:14px">Select the identification dataset you want to open.</p>';

  const choices = document.createElement("div");
  choices.style.cssText = "display:grid;gap:10px";
  datasets.forEach(dataset => {
    const button = document.createElement("button");
    button.type = "button";
    const guide = window.DATASET_GUIDES[dataset];
    const title = guide?.title ?? (dataset.charAt(0).toUpperCase() + dataset.slice(1));
    button.textContent = guide?.inDevelopment ? title + " (in development)" : title;
    button.style.cssText = "width:100%;padding:12px 16px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font:600 16px system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;cursor:pointer;text-align:left";
    button.addEventListener("mouseenter", () => { button.style.background = "#eff6ff"; button.style.borderColor = "#3b82f6"; });
    button.addEventListener("mouseleave", () => { button.style.background = "#f8fafc"; button.style.borderColor = "#cbd5e1"; });
    button.addEventListener("click", () => {
      const params = new URLSearchParams(window.location.search);
      params.set("dataset", dataset);
      window.location.search = params.toString();
    });
    choices.appendChild(button);
  });
  if (includeNewDataset) {
    const newButton = document.createElement("button");
    newButton.type = "button";
    newButton.textContent = "Start New Dataset";
    newButton.style.cssText = "width:100%;margin-top:6px;padding:12px 16px;border:1px solid #0f172a;border-radius:10px;background:#0f172a;color:#fff;font:600 16px system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;cursor:pointer;text-align:left";
    newButton.addEventListener("click", () => {
      const params = new URLSearchParams(window.location.search);
      params.set("dataset", "new");
      window.location.search = params.toString();
    });
    choices.appendChild(newButton);
  }

  panel.appendChild(choices);
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
  choices.querySelector("button")?.focus();
};

window.hideDatasetChooser = function hideDatasetChooser() {
  const overlay = document.getElementById("dataset-chooser-overlay");
  if (overlay) overlay.style.display = "none";
};

window.revealDatasetChooser = function revealDatasetChooser() {
  const overlay = document.getElementById("dataset-chooser-overlay");
  if (overlay) overlay.style.display = "flex";
};
