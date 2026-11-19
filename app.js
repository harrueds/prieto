/*
 * DESARMADURÍA HERMANOS PRIETO
 * Configuración y catálogo de productos.
 *
 * Para publicar productos, edita el arreglo PRODUCTS de este archivo.
 * No agregues datos de clientes ni información privada.
 */

const CONFIG = {
  // Escribe el número oficial con código de país, solo dígitos.
  // Ejemplo de formato chileno: 56912345678 (reemplazar por el número real).
  whatsappNumber: "",
  currency: "CLP"
};

/*
 * Ejemplo para agregar un producto:
 * {
 *   id: 1,
 *   name: "Motor diésel",
 *   category: "repuestos", // repuestos | vehiculos | camiones | maquinaria
 *   description: "Descripción breve del producto.",
 *   price: 1500000,
 *   availability: "Disponible", // Disponible | Consultar | Vendido
 *   condition: "Usado",
 *   image: "assets/productos/motor.jpg" // opcional
 * }
 *
 * Los siguientes datos están vacíos intencionalmente: todavía no se han
 * proporcionado productos, precios ni disponibilidad reales de la empresa.
 */
const PRODUCTS = [];

const CATEGORY_NAMES = {
  repuestos: "Repuestos",
  vehiculos: "Vehículos",
  camiones: "Camiones",
  maquinaria: "Maquinaria"
};

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const contactWhatsApp = document.querySelector("#contactWhatsApp");

function formatPrice(price) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: CONFIG.currency,
    maximumFractionDigits: 0
  }).format(price);
}

function getWhatsAppUrl(message) {
  const number = CONFIG.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function createWhatsAppLink(product) {
  const message = `Hola, quisiera consultar por este producto: ${product.name}. ¿Me pueden confirmar su disponibilidad y condiciones?`;
  const url = getWhatsAppUrl(message);

  if (!url) {
    return `<a class="product-card__action" href="#contacto">Consultar producto <span>↗</span></a>`;
  }

  return `<a class="product-card__action" href="${url}" target="_blank" rel="noopener">Consultar por WhatsApp <span>↗</span></a>`;
}

function renderProduct(product) {
  const category = CATEGORY_NAMES[product.category] || "Producto";
  const image = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
    : `<span class="product-card__placeholder" aria-hidden="true">HP</span>`;

  const availabilityClass = product.availability === "Vendido"
    ? "product-stock product-stock--unavailable"
    : "product-stock";

  const price = Number.isFinite(product.price) && product.price > 0
    ? formatPrice(product.price)
    : "Consultar precio";

  return `
    <article class="product-card">
      <div class="product-card__image">
        ${image}
        <span class="product-card__tag">${product.condition || "Segunda mano"}</span>
      </div>
      <div class="product-card__body">
        <span class="product-card__category">${category}</span>
        <h3>${product.name}</h3>
        <p class="product-card__description">${product.description || "Consulta por más información y detalles del producto."}</p>
        <div class="product-card__bottom">
          <strong class="product-price">${price}</strong>
          <span class="${availabilityClass}">${product.availability || "Consultar"}</span>
        </div>
        ${createWhatsAppLink(product)}
      </div>
    </article>
  `;
}

function renderCatalog() {
  if (!productGrid) return;

  const searchTerm = (searchInput?.value || "").trim().toLocaleLowerCase("es-CL");
  const selectedCategory = categoryFilter?.value || "todos";

  const filteredProducts = PRODUCTS.filter((product) => {
    const searchableText = [
      product.name,
      product.description,
      product.category,
      product.condition
    ].join(" ").toLocaleLowerCase("es-CL");

    const matchesSearch = searchableText.includes(searchTerm);
    const matchesCategory = selectedCategory === "todos" || product.category === selectedCategory;
    return matchesSearch && matchesCategory && product.availability !== "Vendido";
  });

  if (filteredProducts.length === 0) {
    const hasProducts = PRODUCTS.some((product) => product.availability !== "Vendido");
    const message = hasProducts
      ? "No encontramos productos que coincidan con tu búsqueda. Prueba con otro término o categoría."
      : "Estamos preparando nuestro catálogo. Mientras tanto, contáctanos y cuéntanos qué repuesto, vehículo o equipo necesitas.";

    productGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__mark">HP</div>
        <h3>${hasProducts ? "No hay resultados" : "Próximamente, nuestro catálogo"}</h3>
        <p>${message}</p>
        <a class="button button--gold" href="#contacto">Consultar disponibilidad <span>→</span></a>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filteredProducts.map(renderProduct).join("");
}

function setupWhatsApp() {
  if (!contactWhatsApp) return;

  const url = getWhatsAppUrl("Hola, quisiera recibir información sobre sus productos y servicios.");
  if (url) {
    contactWhatsApp.href = url;
    contactWhatsApp.target = "_blank";
    contactWhatsApp.rel = "noopener";
    contactWhatsApp.setAttribute("aria-label", "Contactar a Desarmaduría Hermanos Prieto por WhatsApp");
  } else {
    contactWhatsApp.href = "mailto:";
    contactWhatsApp.removeAttribute("target");
    contactWhatsApp.addEventListener("click", (event) => {
      event.preventDefault();
      alert("El número oficial de WhatsApp todavía no está configurado. Puedes agregarlo en CONFIG al inicio del archivo app.js.");
    });
  }
}

function setupNavigation() {
  const toggle = document.querySelector("#menuToggle");
  const nav = document.querySelector("#mainNav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}

function setupCategoryLinks() {
  document.querySelectorAll("[data-category-link]").forEach((link) => {
    link.addEventListener("click", () => {
      if (categoryFilter) {
        categoryFilter.value = link.dataset.categoryLink;
        renderCatalog();
      }
    });
  });
}

searchInput?.addEventListener("input", renderCatalog);
categoryFilter?.addEventListener("change", renderCatalog);

document.querySelector("#currentYear").textContent = new Date().getFullYear();

renderCatalog();
setupWhatsApp();
setupNavigation();
setupCategoryLinks();
