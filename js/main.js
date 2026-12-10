// Portfolio Hamadoun CISSE — interactions calquées sur jjettas.com, sans dépendance
(() => {
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const progression = (el) => { // 0 quand le haut de la section touche le haut de l'écran, 1 à la fin de l'épinglage
    const r = el.getBoundingClientRect();
    return borne(-r.top / Math.max(1, r.height - innerHeight));
  };

  /* ---------- en-tête : couleur selon la surface dessous ---------- */
  const entete = document.querySelector(".entete");
  const surfaces = [...document.querySelectorAll("[data-theme]")];
  const majEntete = () => {
    const sous = surfaces.find((s) => { const r = s.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36; });
    entete.classList.toggle("clair", sous?.dataset.theme === "clair");
    entete.classList.toggle("defile", scrollY > innerHeight * 0.85);
  };

  /* ---------- menu (carte flottante) ---------- */
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("menu");
  const basculer = (ouvert) => {
    menu.hidden = !ouvert;
    burger.setAttribute("aria-expanded", ouvert);
    burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
  };
  burger.addEventListener("click", () => basculer(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target === menu || e.target.closest("a")) basculer(false); });
  addEventListener("keydown", (e) => e.key === "Escape" && basculer(false));

  /* ---------- projets : défilement horizontal épinglé ---------- */
  const projets = document.querySelector(".projets");
  const cartes = projets.querySelector(".piste-cartes");
  const regle = projets.querySelector(".regle");
  let course = 0;
  const mesurerProjets = () => {
    if (reduit) return;
    projets.classList.add("epingle-actif");
    course = Math.max(0, cartes.scrollWidth - innerWidth);
    projets.style.setProperty("--hauteur", `${innerHeight + course * 1.15}px`);
  };
  const majProjets = () => {
    if (!projets.classList.contains("epingle-actif")) return;
    const x = -progression(projets) * course;
    cartes.style.transform = `translate3d(${x}px,0,0)`;
    regle.style.transform = `translate3d(${x}px,0,0)`;
  };
  projets.querySelectorAll(".carte").forEach((c) => {
    const retourner = () => c.classList.toggle("retournee");
    c.addEventListener("click", (e) => { if (!e.target.closest("a")) retourner(); });
    c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); retourner(); } });
  });

  /* ---------- matrice de points qui glisse ---------- */
  const points = document.querySelector(".points");
  const ligne = points.querySelector(".points-ligne");
  const majPoints = () => {
    const r = points.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    ligne.style.transform = `translate3d(${-p * (ligne.offsetWidth - innerWidth) * 0.6}px,0,0)`;
  };

  /* ---------- citation lettre à lettre + polaroïds ---------- */
  const citation = document.querySelector(".citation");
  const texte = citation.querySelector("[data-lettres]");
  texte.setAttribute("aria-label", texte.textContent);
  texte.innerHTML = texte.textContent.trim().split(" ").map((mot) =>
    `<span style="white-space:nowrap" aria-hidden="true">${[...mot].map((l) => `<span class="l">${l}</span>`).join("")}</span>`
  ).join(" ");
  const lettres = texte.querySelectorAll(".l");
  const polaroids = [...citation.querySelectorAll(".polaroid")];
  const majCitation = () => {
    const p = progression(citation);
    const n = Math.round(borne(p / 0.45) * lettres.length);
    lettres.forEach((l, i) => l.classList.toggle("vu", i < n));
    const etroit = innerWidth < 700;
    polaroids.forEach((img) => {
      const d = parseFloat(img.style.getPropertyValue("--d")) || 0;
      const q = borne((p - 0.5 - d * 0.5) / 0.3);           // 0 → 1 : la photo monte
      const x = parseFloat(img.style.getPropertyValue("--x")) * (etroit ? 0.9 : 2.2);
      const r = parseFloat(img.style.getPropertyValue("--r"));
      const y = (1 - q) * innerHeight * 1.1;
      img.style.transform = `translate(calc(-50% + ${x}%), calc(-50% + ${y}px)) rotate(${r * (0.4 + q * 0.6)}deg)`;
    });
  };

  /* ---------- sites web : pile de captures pilotée par le défilement ---------- */
  const SITES = [
    ["Groupe Diallo & Associés", "gda", "https://gdamali.net/", "Site institutionnel du groupe : 5 pôles d'activité, chiffres clés, partenaires, équipe dirigeante, filiales, WhatsApp."],
    ["Toguna Mining Corporation", "toguna-mining", "https://togunamining.net/", "Carrières et matériaux (dolérite, calcaire, gravier, galets, pierres taillées) : produits, galerie, partenaires, contact."],
    ["Toguna Mining — liens officiels", "toguna-qr", "https://qr.togunamining.net/", "Page « link hub » accessible par QR code : site, boutique galets décoratifs, téléphone/WhatsApp, réseaux."],
    ["Toguna Motors — catalogue", "toguna-catalogue", "https://catalogue.toguna-motors.com/", "Fiches techniques Haval / GWM / JMC, filtres marque et motorisation (électrique, hybride, essence), fiches PDF."],
    ["Toguna Motors — inauguration", "toguna-event", "https://event.toguna-motors.com/", "Page événement du showroom de Senou : programme, 8 véhicules, itinéraire, compte à rebours, inscription."],
    ["VP — Vêtement Palace", "vp", "https://vpofficiel.com/", "Mode traditionnelle premium : catalogue, panier, commande WhatsApp en 3 étapes, suivi par QR code."],
    ["Sa'Hello", "sahello", "https://sahello.com/", "Agro-business (maraîchage, pisciculture, aviculture, transformation) : produits, page commande."],
    ["Farafinatignɛ", "farafinatigne", "https://farafinatigne.com/", "Artisanat malien en gros (bijoux, bogolan, déco) : boutique par catégorie, catalogue PDF, devis WhatsApp ou e-mail."],
    ["S-ComPlus SARL", "scomplus", "https://scomplusgroup.com/", "Groupe multisectoriel : 7 domaines d'activité, filiale sport (profils joueurs, vidéos), FAQ, contact."],
  ];
  const sites = document.querySelector(".sites");
  const pile = sites.querySelector(".sites-pile");
  const puces = sites.querySelector(".sites-puces");
  const nom = sites.querySelector(".sites-nom");
  const desc = sites.querySelector(".sites-desc");
  const lienGrand = sites.querySelector(".sites-lien");
  const lienPetit = document.createElement("a");
  lienPetit.className = "pilule"; lienPetit.target = "_blank"; lienPetit.rel = "noopener"; lienPetit.textContent = "Voir le site ↗";
  desc.after(lienPetit);
  pile.innerHTML = SITES.map(([n, f]) => `<figure><img src="images/sites/${f}.webp" alt="Capture du site ${n}" width="960" height="600" loading="lazy"></figure>`).join("");
  puces.innerHTML = SITES.map(([n], i) => `<li><button type="button" aria-label="${n}" data-i="${i}"></button></li>`).join("");
  sites.querySelector(".sites-defilant .defilant-piste").innerHTML =
    [...SITES, ...SITES].map(([n]) => `<span>${n}</span>`).join("");
  const figures = [...pile.children];
  const boutons = [...puces.querySelectorAll("button")];
  let actif = -1;
  const montrer = (i) => {
    if (i === actif) return;
    actif = i;
    figures.forEach((f, j) => { f.classList.toggle("actif", j === i); f.classList.toggle("avant", j === i - 1); });
    boutons.forEach((b, j) => b.setAttribute("aria-current", j === i));
    const [n, , url, d] = SITES[i];
    nom.textContent = n; desc.textContent = d; lienGrand.href = lienPetit.href = url;
  };
  const sitesEpingle = !reduit;
  if (sitesEpingle) sites.classList.add("epingle-actif");
  const majSites = () => {
    if (!sitesEpingle) return;
    montrer(Math.min(SITES.length - 1, Math.floor(progression(sites) * SITES.length)));
  };
  boutons.forEach((b) => b.addEventListener("click", () => {
    const i = +b.dataset.i;
    if (!sitesEpingle) return montrer(i);
    const haut = sites.offsetTop + ((i + 0.5) / SITES.length) * (sites.offsetHeight - innerHeight);
    scrollTo({ top: haut, behavior: "smooth" });
  }));
  montrer(0);

  /* ---------- bandeaux : dupliquer le contenu pour une boucle sans couture ---------- */
  document.querySelectorAll(".galerie-defilant .defilant-piste, .pied-defilant .defilant-piste").forEach((p) => {
    p.innerHTML += p.innerHTML;
    [...p.children].slice(p.children.length / 2).forEach((el) => el.setAttribute("aria-hidden", "true"));
  });

  /* ---------- boucle ---------- */
  let attente = false;
  const tout = () => { attente = false; majEntete(); majProjets(); majPoints(); majCitation(); majSites(); };
  const demander = () => { if (!attente) { attente = true; requestAnimationFrame(tout); } };
  addEventListener("scroll", demander, { passive: true });
  addEventListener("resize", () => { mesurerProjets(); demander(); });
  mesurerProjets();
  if (reduit) lettres.forEach((l) => l.classList.add("vu"));
  // relancer la mesure une fois les images et polices chargées
  addEventListener("load", () => { mesurerProjets(); tout(); });
  document.fonts?.ready.then(() => { mesurerProjets(); tout(); });
  tout();

  document.getElementById("annee").textContent = new Date().getFullYear();
})();
