const WHATSAPP_NUMBER = "524422803052";

const CATALOG_ITEMS = [
  {
    src: "assets/img/marco-jaguar-dorado.jpg",
    title: "Marco Hoja de Oro Clásico",
    category: "dorado",
    categoryLabel: "Dorados",
    desc: "Moldura ancha en madera con acabado en hoja de oro cepillado y entrecaye interior dorado."
  },
  {
    src: "assets/img/marco-bosque-dorado-cajon.jpg",
    title: "Cajón Profundo en Hoja de Oro",
    category: "dorado",
    categoryLabel: "Dorados · Gran formato",
    desc: "Marco tipo cajón en dorado suave con fondo blanco para dar profundidad a paisajes panorámicos."
  },
  {
    src: "assets/img/marco-paisaje-dorado.jpg",
    title: "Dorado Ancho con Entrecaye Negro",
    category: "dorado",
    categoryLabel: "Dorados",
    desc: "Perfil dorado de textura fina combinado con entrecaye negro que separa y enmarca la obra."
  },
  {
    src: "assets/img/marco-bosque-plateado.jpg",
    title: "Plata Satinada con Entrecaye Negro",
    category: "plateado",
    categoryLabel: "Plateados",
    desc: "Marco ancho en hoja de plata con filo exterior e interior en negro para resaltar tonos vivos."
  },
  {
    src: "assets/img/marco-flores-plateado.jpg",
    title: "Plata Cepillada Contemporánea",
    category: "plateado",
    categoryLabel: "Plateados",
    desc: "Acabado metálico en plata cálida con entrecaye negro de contraste limpio."
  },
  {
    src: "assets/img/marco-horizonte-plateado.jpg",
    title: "Panorámico en Hoja de Plata",
    category: "plateado",
    categoryLabel: "Plateados · Gran formato",
    desc: "Formato alargado en madera con terminado plata cepillado y filo interior negro."
  },
  {
    src: "assets/img/marco-marina-plateado.jpg",
    title: "Plata Ancha para Marina",
    category: "plateado",
    categoryLabel: "Plateados",
    desc: "Moldura de presencia en hoja de plata con doble perfil negro para obras de gran luz."
  },
  {
    src: "assets/img/marco-toro-plateado.jpg",
    title: "Doble Perfil Plata y Negro",
    category: "plateado",
    categoryLabel: "Plateados",
    desc: "Combinación de marco exterior plateado, marialuisa negra y filete metálico interior."
  },
  {
    src: "assets/img/marco-jardin-plateado-negro.jpg",
    title: "Plata Exterior con Centro Negro",
    category: "plateado",
    categoryLabel: "Plateados · Gran formato",
    desc: "Enmarcado de galería con banda negra intermedia y doble filo en hoja de plata."
  },
  {
    src: "assets/img/marco-agaves-plata-negro.jpg",
    title: "Plata con Marialuisa Negra Amplia",
    category: "plateado",
    categoryLabel: "Plateados",
    desc: "Diseño equilibrado para obra atmosférica con amplia separación negra y filo metálico."
  },
  {
    src: "assets/img/marco-cerro-negro-filo.jpg",
    title: "Negro Mate con Doble Filete Plata",
    category: "negro",
    categoryLabel: "Negros con filo",
    desc: "Marco negro sobrio con doble línea plateada que aporta profundidad museográfica."
  },
  {
    src: "assets/img/marco-desierto-negro-plata.jpg",
    title: "Negro Profundo con Filo Interior",
    category: "negro",
    categoryLabel: "Negros con filo",
    desc: "Perfil negro limpio con filete interior plateado, ideal para paisajes y arte contemporáneo."
  },
  {
    src: "assets/img/marco-cascada-negro-plata.jpg",
    title: "Negro de Gran Formato con Filo Plata",
    category: "negro",
    categoryLabel: "Negros con filo · Gran formato",
    desc: "Estructura reforzada en negro satinado con filete interior metálico para lienzos amplios."
  },
  {
    src: "assets/img/marco-flores-panoramico-negro.jpg",
    title: "Panorámico Negro con Filo Exterior",
    category: "negro",
    categoryLabel: "Negros con filo · Gran formato",
    desc: "Marco negro con doble fileteado plateado en perímetro exterior e interior."
  },
  {
    src: "assets/img/marco-vertical-monumental.jpg",
    title: "Vertical Monumental Plata y Negro",
    category: "gran-formato",
    categoryLabel: "Gran formato",
    desc: "Pieza vertical de gran escala fabricada en madera con perfil plateado y centro negro."
  },
  {
    src: "assets/img/instalacion-residencial-panoramico.jpg",
    title: "Instalación Residencial Panorámica",
    category: "gran-formato",
    categoryLabel: "Gran formato · Instalación",
    desc: "Obra panorámica enmarcada en negro con filete plata instalada en sala residencial."
  },
  {
    src: "assets/img/instalacion-mural-escalera.jpg",
    title: "Montaje de Obra Monumental",
    category: "gran-formato",
    categoryLabel: "Gran formato · Instalación",
    desc: "Proceso de instalación en altura para cuadro monumental de varios metros."
  },
  {
    src: "assets/img/instalacion-equipo-mural.jpg",
    title: "Entrega e Instalación en Sitio",
    category: "gran-formato",
    categoryLabel: "Gran formato · Instalación",
    desc: "Equipo de Marcos Finos Campos frente a obra monumental instalada y terminada."
  }
];

const catalogGrid = document.getElementById("catalogGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxWa = document.getElementById("lightboxWa");
const lightboxClose = document.getElementById("lightboxClose");

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderCatalog(filter = "todos") {
  const items = filter === "todos"
    ? CATALOG_ITEMS
    : CATALOG_ITEMS.filter((item) => item.category === filter);

  catalogGrid.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "work-card";

    card.innerHTML = `
      <button type="button" class="work-thumb" aria-label="Ampliar ${item.title}">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
      </button>
      <div class="work-body">
        <span class="work-tag">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <button type="button" class="work-link">Ver detalle y cotizar</button>
      </div>
    `;

    card.querySelector(".work-thumb").addEventListener("click", () => openLightbox(item));
    card.querySelector(".work-link").addEventListener("click", () => openLightbox(item));
    catalogGrid.appendChild(card);
  });
}

function openLightbox(item) {
  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxCategory.textContent = item.categoryLabel;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc;
  lightboxWa.href = buildWhatsAppUrl(
    `Hola, vi el catálogo de Marcos Finos Campos y me interesa cotizar un acabado similar a: "${item.title}".`
  );
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    renderCatalog(btn.dataset.filter);
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target.dataset.close === "true") {
    closeLightbox();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

// Share digital business card
const shareCardBtn = document.getElementById("shareCardBtn");
const shareFeedback = document.getElementById("shareFeedback");

shareCardBtn.addEventListener("click", async () => {
  const shareData = {
    title: "Marcos Finos Campos",
    text: "Marcos en madera con terminados finos · Santa Rosa Jáuregui, Querétaro · WhatsApp: 442 280 3052",
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      shareFeedback.textContent = "Tarjeta compartida.";
      return;
    } catch {
      // User cancelled or fallback to clipboard
    }
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    shareFeedback.textContent = "Enlace copiado al portapapeles.";
  } catch {
    shareFeedback.textContent = "Copia la dirección del navegador para compartir.";
  }
});

// Quote form -> WhatsApp
const quoteForm = document.getElementById("quoteForm");
quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const dimensions = document.getElementById("dimensions").value.trim();
  const finish = document.getElementById("finish").value;
  const notes = document.getElementById("notes").value.trim();

  let msg = `Hola Marcos Finos Campos, soy ${name}. Me gustaría cotizar un marco:\n` +
            `• Medidas aproximadas: ${dimensions}\n` +
            `• Acabado de interés: ${finish}`;

  if (notes) {
    msg += `\n• Detalles: ${notes}`;
  }

  window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
});

renderCatalog("todos");
