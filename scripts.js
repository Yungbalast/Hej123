const form = document.querySelector("#simulation-form");
const list = document.querySelector("#simulation-list");
const emptyState = document.querySelector("#empty-state");
const clearButton = document.querySelector("#clear-simulations");

const storageKey = "simulations";

const createId = () => {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
  return `sim-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
};

const loadSimulations = () => {
  const stored = localStorage.getItem(storageKey);
  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch (error) {
    console.warn("Kunde inte läsa sparade simulationer.", error);
    return [];
  }
};

const saveSimulations = (simulations) => {
  localStorage.setItem(storageKey, JSON.stringify(simulations));
};

const renderSimulations = (simulations) => {
  list.innerHTML = "";
  emptyState.style.display = simulations.length ? "none" : "block";

  simulations.forEach((simulation) => {
    const card = document.createElement("article");
    card.className = "simulation-card";

    const title = document.createElement("h3");
    title.textContent = simulation.name;

    const description = document.createElement("p");
    description.textContent = simulation.description || "Ingen beskrivning än.";

    card.append(title, description);

    if (simulation.link) {
      const link = document.createElement("a");
      link.href = simulation.link;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "Öppna simulation";
      card.append(link);
    }

    list.append(card);
  });
};

const handleSubmit = (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const newSimulation = {
    id: createId(),
    name: formData.get("name").trim(),
    description: formData.get("description").trim(),
    link: formData.get("link").trim(),
  };

  if (!newSimulation.name) {
    return;
  }

  const simulations = loadSimulations();
  simulations.unshift(newSimulation);
  saveSimulations(simulations);
  renderSimulations(simulations);
  form.reset();
};

const handleClear = () => {
  saveSimulations([]);
  renderSimulations([]);
};

form.addEventListener("submit", handleSubmit);
clearButton.addEventListener("click", handleClear);

renderSimulations(loadSimulations());
