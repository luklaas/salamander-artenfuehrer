const species = [
  {
    id: "feuersalamander",
    no: "01",
    name: "Feuersalamander",
    latin: "Salamandra salamandra",
    group: "Salamander",
    filters: ["salamander", "land"],
    lifestyle: "Landbewohner",
    temp: "14–18 °C",
    climate: "70–90 %",
    size: "14–20 cm",
    level: "Anspruchsvoll",
    bg: "#263a28",
    accent: "#edc938",
    pattern: "bands",
    image: "assets/species/feuersalamander.jpg",
    lead: "Der ikonische Waldbewohner braucht Kühle, Struktur und sehr viel Ruhe – kein klassisches Einsteigertier.",
    setup: ["Großzügiges, gut belüftetes Waldterrarium", "Lauberde, Moos und mehrere enge Verstecke", "Feuchtegradient statt dauerhaft nassem Boden", "Sehr flache Wasserschale; keine tiefe Wasserzone"],
    food: "Abwechslungsreiche, passend große Wirbellose wie Regenwürmer, Asseln und geeignete Futterinsekten. Futtertiere hochwertig ernähren; adulte Tiere maßvoll füttern.",
    warning: "Besonders sensible Haut und Bsal-Risiko. Nur dokumentierte Nachzucht, Rechtslage und mögliche Meldepflicht vorab mit der zuständigen Behörde klären. Niemals Wildtiere entnehmen.",
    source: "https://www.caudata.org/cc/species/Salamandra/Salamandra_sp.shtml"
  },
  {
    id: "axolotl",
    no: "02",
    name: "Axolotl",
    latin: "Ambystoma mexicanum",
    group: "Salamander",
    filters: ["salamander", "wasser"],
    lifestyle: "Vollaquatisch",
    temp: "14–18 °C",
    climate: "Klares Kaltwasser",
    size: "23–30 cm",
    level: "Fortgeschritten",
    bg: "#355d62",
    accent: "#edc4b6",
    pattern: "gills",
    image: "assets/species/axolotl.jpg",
    lead: "Ein Salamander, der Larvenmerkmale behält: Die berühmten Kiemenäste machen sauberes, kühles Wasser zur Lebensgrundlage.",
    setup: ["Großes, vollständig eingefahrenes Kaltwasseraquarium", "Feiner Sand oder sicherer, nicht verschluckbarer Boden", "Schwache, diffus geführte Strömung", "Höhlen, Sichtschutz und gedämpftes Licht"],
    food: "Regenwürmer und hochwertige, sinkende Axolotl-Pellets bilden eine gute Basis. Futterreste zeitnah entfernen; keine Futterfische als Standardfutter.",
    warning: "Ab 20 °C wird es kritisch, über 25 °C ist nur sehr kurzfristig tolerierbar. Die sommerliche Kühlung muss vor dem Kauf realistisch getestet sein. Kein Kies, der ins Maul passt.",
    source: "https://www.caudata.org/cc/species/Ambystoma/A_mexicanum.shtml"
  },
  {
    id: "tigersalamander",
    no: "03",
    name: "Tigersalamander",
    latin: "Ambystoma mavortium mavortium",
    group: "Salamander",
    filters: ["salamander", "land"],
    lifestyle: "Grabender Landbewohner",
    temp: "16–20 °C",
    climate: "Kühl & erdfeucht",
    size: "18–30 cm",
    level: "Fortgeschritten",
    bg: "#66562c",
    accent: "#d9b845",
    pattern: "bands",
    image: "assets/species/tigersalamander-mavortium.jpg",
    lead: "Die gebänderte Nominatform fällt durch breite goldgelbe Balken auf dunklem Grund auf. Als grabender Salamander verbringt sie dennoch den Großteil ihrer Zeit unterirdisch.",
    setup: ["Große Grundfläche mit ausbruchssicherem Deckel", "Mindestens handtiefe, grabfähige Lauberde", "Mehrere Korkröhren und kühle Rückzugsorte", "Feuchte und etwas trockenere Zone anbieten"],
    food: "Regenwürmer sind ein ideales Hauptfutter; ergänzt durch geeignete Futterinsekten. Wegen der Neigung zu Übergewicht Körperform und Fütterungsrhythmus beobachten.",
    warning: "Zeichnung und Gelbanteil variieren individuell. Für eine sichere Zuordnung zu A. m. mavortium sind dokumentierte Herkunft und wissenschaftlicher Name entscheidend; keine Vergesellschaftung mit kleineren Tieren.",
    source: "https://www.nmherpsociety.org/amphibians/ambystomamavortiummavortium/index.html"
  },
  {
    id: "feuerbauchmolch",
    no: "04",
    name: "Feuerbauchmolch",
    latin: "Cynops orientalis",
    group: "Molch",
    filters: ["molch", "wasser"],
    lifestyle: "Überwiegend aquatisch",
    temp: "14–20 °C",
    climate: "Kühlwasser",
    size: "6–10 cm",
    level: "Anspruchsvoll",
    bg: "#304a46",
    accent: "#e96c42",
    pattern: "belly",
    image: "assets/species/feuerbauchmolch.jpg",
    lead: "Klein, leise und wärmeempfindlich. Dichte Wasserpflanzen und ruhiges, kühles Wasser geben Sicherheit.",
    setup: ["Gut bepflanztes, eingefahrenes Aquarium", "Mehrere leicht erreichbare Land- und Ruheplätze", "Geringe Strömung und schattige Bereiche", "Absolut ausbruchssichere Abdeckung"],
    food: "Kleine Regenwurmstücke, Wasserasseln, Enchyträen sowie geeignete Frost- und Lebendfuttertiere. Nicht jedes Tier akzeptiert Pellets zuverlässig.",
    warning: "Temperaturen über 23 °C vermeiden. Importtiere sind oft geschwächt; verantwortungsvoll ist ausschließlich gesunde, nachvollziehbare Nachzucht mit Quarantäne. Taxonomischer Hinweis: In neueren Systematiken wird die Art auch als Hypselotriton orientalis geführt.",
    source: "https://www.caudata.org/cc/species/Cynops/C_orientalis.shtml"
  },
  {
    id: "rippenmolch",
    no: "05",
    name: "Spanischer Rippenmolch",
    latin: "Pleurodeles waltl",
    group: "Molch",
    filters: ["molch", "wasser"],
    lifestyle: "Vollaquatisch",
    temp: "16–20 °C",
    climate: "Ruhiges Kaltwasser",
    size: "15–25 cm",
    level: "Gut planbar",
    bg: "#5b6650",
    accent: "#c99c5b",
    pattern: "ribs",
    image: "assets/species/rippenmolch.jpg",
    lead: "Der große, ruhige Molch gilt bei sauberem Kaltwasser als robust – seine Körpergröße verlangt trotzdem viel Beckenfläche.",
    setup: ["Geräumiges, bepflanztes Aquarium", "Ruhige Zonen und kleine, gut erreichbare Insel", "Sand, große Steine oder bodenlose Haltung", "Wasserstand und Einrichtung mit freien Schwimmwegen"],
    food: "Regenwürmer, geeignete Molchpellets und abwechslungsreiches Wasserfutter. Beutefische sind wegen Verletzungs- und Krankheitsrisiko kein Standardfutter.",
    warning: "Am besten unter 21 °C halten. Die Abwehrreaktion mit durch die Haut tretenden Rippenspitzen ist ein Stresssignal – Handling konsequent vermeiden.",
    source: "https://www.caudata.org/cc/species/Pleurodeles/P_waltl.shtml"
  },
  {
    id: "kaisermolch",
    no: "06",
    name: "Kaisermolch",
    latin: "Tylototriton shanjing",
    group: "Molch",
    filters: ["molch", "land"],
    lifestyle: "Landbewohner",
    temp: "16–24 °C",
    climate: "Saisonal feucht",
    size: "15–20 cm",
    level: "Für Erfahrene",
    bg: "#402d27",
    accent: "#d46b35",
    pattern: "ridge",
    image: "assets/species/kaisermolch.jpg",
    lead: "Seine orangefarbenen Knochenkämme sind Warnsignal und Schutz zugleich. Jahreszeitliche Wechsel prägen die Haltung.",
    setup: ["Überwiegend terrestrisches, strukturiertes Terrarium", "Feuchtegradient auf lockerer, nicht sumpfiger Erde", "Viele Verstecke und eine flache Wasserzone", "Saisonale Temperatur- und Feuchteänderung beachten"],
    food: "Regenwürmer und abwechslungsreiche geeignete Wirbellose. Große, harte oder sehr fettreiche Futtertiere nur sparsam anbieten.",
    warning: "Taxonomie und Schutzstatus asiatischer Krokodilmolche ändern sich teils; Herkunftsnachweis und aktuelle CITES-/EU-Regeln vor jeder Anschaffung fachkundig prüfen.",
    source: "https://www.caudata.org/cc/species/Tylototriton/T_shanjing.shtml"
  }
];

const grid = document.querySelector("#species-grid");
const dialog = document.querySelector("#species-dialog");
const dialogContent = document.querySelector("#dialog-content");

function cardTemplate(animal) {
  return `<article class="species-card reveal" data-filters="${animal.filters.join(" ")}">
    <div class="card-art" style="--card-bg:${animal.bg}" data-field="KI-FOTODARSTELLUNG / ${animal.no}">
      <img src="${animal.image}" alt="Fotorealistische KI-Darstellung: ${animal.name}" loading="lazy" decoding="async" />
      <span class="card-code">${animal.latin}</span>
    </div>
    <div class="card-body">
      <div class="card-topline">
        <span class="card-type">${animal.group} · ${animal.lifestyle}</span>
        <span class="difficulty">${animal.level}</span>
      </div>
      <h3>${animal.name}</h3>
      <p class="latin">${animal.latin}</p>
      <div class="quick-facts">
        <span><small>Temperatur</small><b>${animal.temp}</b></span>
        <span><small>Milieu</small><b>${animal.climate}</b></span>
        <span><small>Größe</small><b>${animal.size}</b></span>
      </div>
      <button class="profile-button" type="button" data-open="${animal.id}">Profil ansehen <span>→</span></button>
    </div>
  </article>`;
}

grid.innerHTML = species.map(cardTemplate).join("");

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    document.querySelectorAll(".species-card").forEach((card) => {
      const show = filter === "all" || card.dataset.filters.split(" ").includes(filter);
      card.classList.toggle("hidden", !show);
    });
  });
});

function openProfile(animal) {
  dialogContent.innerHTML = `
    <div class="dialog-hero" style="--dialog-bg:linear-gradient(90deg, rgba(8,16,12,.84), rgba(8,16,12,.18)), url('${animal.image}')">
      <p class="eyebrow">Artenprofil / ${animal.no}</p>
      <h2 id="dialog-title">${animal.name}</h2>
      <p>${animal.latin}</p>
    </div>
    <div class="dialog-body">
      <p class="dialog-lead">${animal.lead}</p>
      <div class="parameter-grid">
        <div><span>Temperatur</span><strong>${animal.temp}</strong></div>
        <div><span>Milieu</span><strong>${animal.climate}</strong></div>
        <div><span>Größe</span><strong>${animal.size}</strong></div>
        <div><span>Erfahrung</span><strong>${animal.level}</strong></div>
      </div>
      <div class="dialog-columns">
        <div><h3>Lebensraum nachbauen</h3><ul>${animal.setup.map((item) => `<li>${item}</li>`).join("")}</ul></div>
        <div><h3>Fütterung</h3><p>${animal.food}</p></div>
      </div>
      <div class="warning-box"><b>!</b><p>${animal.warning}</p></div>
      <a class="dialog-source" href="${animal.source}" target="_blank" rel="noreferrer">Vertiefendes Artenprofil öffnen ↗</a>
    </div>`;
  dialog.showModal();
  document.body.classList.add("dialog-open");
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open]");
  if (!button) return;
  const animal = species.find((item) => item.id === button.dataset.open);
  if (animal) openProfile(animal);
});

function closeDialog() {
  dialog.close();
  document.body.classList.remove("dialog-open");
}

document.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const checkboxes = [...document.querySelectorAll("#self-check input")];
const checkResult = document.querySelector("#check-result");
checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const checked = checkboxes.filter((item) => item.checked).length;
    checkResult.querySelector("strong").textContent = `${checked} / 4`;
    checkResult.querySelector("span").textContent = checked === 4
      ? "Gute Basis. Jetzt artspezifische Fachliteratur und Herkunft klären."
      : "Vier Haken sind der Anfang – kein Ersatz für Sachkunde.";
    checkResult.classList.toggle("complete", checked === 4);
  });
});

const menuButton = document.querySelector(".menu-button");
const header = document.querySelector(".site-header");
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menuButton.setAttribute("aria-label", expanded ? "Menü öffnen" : "Menü schließen");
  header.classList.toggle("open", !expanded);
});
header.querySelectorAll("nav a").forEach((link) => link.addEventListener("click", () => {
  header.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Menü öffnen");
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
