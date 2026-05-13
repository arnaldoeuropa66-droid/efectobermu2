const renderCards = (selector, items, template) => {
  const node = document.querySelector(selector);
  if (!node) return;
  node.innerHTML = items.map(template).join("");
};

renderCards("#services-grid", siteData.services, (item) => `
  <article class="card">
    <span class="icon">${item.icon}</span>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
  </article>
`);

renderCards("#web-features", siteData.webFeatures, (item) => `
  <article class="feature-item">
    <span class="icon">${item.icon}</span>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
  </article>
`);

const catalogGrid = document.querySelector("#catalog-grid");
const renderCatalogs = (filter = "todos") => {
  const items = filter === "todos"
    ? siteData.catalogs
    : siteData.catalogs.filter((item) => item.type === filter);

  catalogGrid.innerHTML = items.map((item) => `
    <article class="catalog-card" data-type="${item.type}">
      <div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
      <div class="catalog-meta">
        <span>${item.tag}</span>
        <span>${item.status}</span>
      </div>
    </article>
  `).join("");
};

if (catalogGrid) {
  renderCatalogs();
  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderCatalogs(button.dataset.filter);
    });
  });
}

renderCards("#process-list", siteData.process, (item, index) => `
  <article>
    <span>${String(index + 1).padStart(2, "0")}</span>
    <div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
  </article>
`);

renderCards("#pricing-grid", siteData.pricing, (item) => `
  <article class="price-card ${item.featured ? "featured" : ""}">
    <p class="eyebrow">${item.note}</p>
    <h3>${item.title}</h3>
    <div class="price">${item.price}</div>
    <ul>
      ${item.items.map((feature) => `<li>${feature}</li>`).join("")}
    </ul>
  </article>
`);

renderCards("#testimonials-grid", siteData.testimonials, (item) => `
  <article class="card">
    <h3>${item.title}</h3>
    <p>${item.description}</p>
  </article>
`);

renderCards("#faq-list", siteData.faq, (item) => `
  <details class="faq-item">
    <summary>${item.question}</summary>
    <p>${item.answer}</p>
  </details>
`);

renderCards("#pages-grid", siteData.pages, (item) => `
  <article class="page-card">
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    <a href="${item.href}">Preparar pagina</a>
  </article>
`);

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}
