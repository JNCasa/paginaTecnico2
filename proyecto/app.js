const serviceGrid = document.querySelector("#service-grid");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const servicesMenu = document.querySelector(".services-menu");
const servicesMenuToggle = document.querySelector(".services-menu-toggle");
const emailContactForm = document.querySelector("#email-contact-form");
const carouselTrack = document.querySelector("#hero-carousel-track");
const siteDirectory = document.body.dataset.page === "home" ? "./proyecto/" : "./";

function createPhotoPlaceholder() {
  const placeholder = document.createElement("p");
  placeholder.className = "photo-pending";
  placeholder.textContent = "Foto pendiente de agregar";
  return placeholder;
}

const heroCopy = document.querySelector(".hero-copy");
if (heroCopy) {
  const snowLayer = document.createElement("div");
  snowLayer.className = "hero-snow";
  snowLayer.setAttribute("aria-hidden", "true");

  ["❄", "❅", "❄", "✻", "❅", "❄", "✻", "❄"].forEach((flake, index) => {
    const snowflake = document.createElement("span");
    snowflake.className = "hero-snowflake";
    snowflake.textContent = flake;
    snowflake.dataset.depth = String(0.35 + (index % 4) * 0.2);
    snowflake.dataset.rotation = String((index % 2 ? -1 : 1) * (8 + index * 2));
    snowflake.style.setProperty("--snow-duration", `${(5 - Number(snowflake.dataset.depth) * 2.5).toFixed(1)}s`);
    snowflake.style.left = `${8 + ((index * 37) % 84)}%`;
    snowflake.style.top = `${8 + ((index * 29) % 78)}%`;
    snowLayer.append(snowflake);
  });
  heroCopy.prepend(snowLayer);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const snowflakes = [...snowLayer.querySelectorAll(".hero-snowflake")];
  let previousScrollY = window.scrollY;
  let scrollDrift = 0;
  let scrollResetTimer;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - previousScrollY;
    previousScrollY = currentScrollY;
    if (reducedMotion.matches || scrollDelta === 0) return;

    scrollDrift = Math.max(-90, Math.min(90, scrollDrift - scrollDelta * 0.45));
    snowflakes.forEach((snowflake) => {
      const depth = Number(snowflake.dataset.depth);
      snowflake.style.setProperty("--scroll-y", `${scrollDrift * depth}px`);
    });

    window.clearTimeout(scrollResetTimer);
    scrollResetTimer = window.setTimeout(() => {
      scrollDrift = 0;
      snowflakes.forEach((snowflake) => snowflake.style.setProperty("--scroll-y", "0px"));
    }, 120);
  }, { passive: true });

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      window.clearTimeout(scrollResetTimer);
      scrollDrift = 0;
      snowflakes.forEach((snowflake) => snowflake.style.setProperty("--scroll-y", "0px"));
    }
  });

  heroCopy.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches) return;
    const bounds = heroCopy.getBoundingClientRect();
    const breezeX = (event.clientX - bounds.left - bounds.width / 2) / (bounds.width / 2);
    const breezeY = (event.clientY - bounds.top - bounds.height / 2) / (bounds.height / 2);

    snowflakes.forEach((snowflake) => {
      const depth = Number(snowflake.dataset.depth);
      const rotation = Number(snowflake.dataset.rotation);
      snowflake.style.setProperty("--snow-x", `${breezeX * depth * 72}px`);
      snowflake.style.setProperty("--snow-y", `${breezeY * depth * 140}px`);
      snowflake.style.setProperty("--snow-rotation", `${rotation + breezeX * depth * 16 + breezeY * depth * 16}deg`);
    });
  });
  heroCopy.addEventListener("pointerleave", () => {
    snowflakes.forEach((snowflake) => {
      snowflake.style.setProperty("--snow-x", "0px");
      snowflake.style.setProperty("--snow-y", "0px");
      snowflake.style.setProperty("--snow-rotation", `${snowflake.dataset.rotation}deg`);
    });
  });
}

if (carouselTrack) {
  const slides = [
    { src: `${siteDirectory}data/imagesAir/aire.jpg`, alt: "Equipo de aire acondicionado" },
    { src: `${siteDirectory}data/imagesAir/aire2.jpg`, alt: "Trabajo de climatización realizado por TecnoFrío Rosario" },
    { src: `${siteDirectory}data/imagesAir/aire3.jpg`, alt: "Equipo de aire acondicionado instalado" },
  ];
  const counter = document.querySelector("#carousel-index");
  const carousel = carouselTrack.closest(".hero-visual");
  let currentSlide = 0;
  let trackIndex = 1;
  const images = slides.map(({ src, alt }) => {
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt;
    image.setAttribute("aria-hidden", "true");
    return image;
  });
  const lastClone = images[images.length - 1].cloneNode();
  lastClone.setAttribute("aria-hidden", "true");
  const firstClone = images[0].cloneNode();
  firstClone.setAttribute("aria-hidden", "true");
  carouselTrack.replaceChildren(lastClone, ...images, firstClone);
  images[0].removeAttribute("aria-hidden");
  carouselTrack.style.transform = "translateX(-100%)";

  const updateCounter = () => {
    counter.innerHTML = `${String(currentSlide + 1).padStart(2, "0")} <span>/</span> ${String(slides.length).padStart(2, "0")}`;
    images.forEach((image, index) => {
      if (index === currentSlide) image.removeAttribute("aria-hidden");
      else image.setAttribute("aria-hidden", "true");
    });
  };

  const showSlide = (direction) => {
    trackIndex += direction;
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    carouselTrack.style.transform = `translateX(-${trackIndex * 100}%)`;
    updateCounter();
  };

  carouselTrack.addEventListener("transitionend", (event) => {
    if (event.target !== carouselTrack || event.propertyName !== "transform") return;
    if (trackIndex === 0) trackIndex = slides.length;
    else if (trackIndex === slides.length + 1) trackIndex = 1;
    else return;
    carouselTrack.style.transition = "none";
    carouselTrack.style.transform = `translateX(-${trackIndex * 100}%)`;
    carouselTrack.getBoundingClientRect();
    carouselTrack.style.removeProperty("transition");
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let autoplay;
  const stopAutoplay = () => window.clearInterval(autoplay);
  const startAutoplay = () => {
    stopAutoplay();
    if (reducedMotion.matches || carousel?.matches(":hover")) return;
    autoplay = window.setInterval(() => showSlide(1), 5000);
  };

  document.querySelector("#carousel-previous")?.addEventListener("click", () => {
    showSlide(-1);
    startAutoplay();
  });
  document.querySelector("#carousel-next")?.addEventListener("click", () => {
    showSlide(1);
    startAutoplay();
  });
  carousel?.addEventListener("mouseenter", stopAutoplay);
  carousel?.addEventListener("mouseleave", startAutoplay);
  reducedMotion.addEventListener("change", startAutoplay);
  startAutoplay();
}

function createServiceCard(service, index) {
  const article = document.createElement("article");
  article.className = "service-card";

  const imageLink = document.createElement("a");
  imageLink.className = "service-image";
  imageLink.href = `./${service.slug}.html`;
  imageLink.setAttribute("aria-label", `Ver servicio de ${service.title}`);

  const image = document.createElement("img");
  image.alt = service.photoAlt;
  image.loading = "lazy";
  image.addEventListener("error", () => {
    imageLink.classList.add("has-no-image");
    image.replaceWith(createPhotoPlaceholder());
  }, { once: true });
  image.src = service.photo;
  imageLink.append(image);

  const imageTitle = document.createElement("span");
  imageTitle.className = "service-image-title";
  imageTitle.textContent = service.title;
  imageLink.append(imageTitle);

  const number = document.createElement("span");
  number.className = "service-number";
  number.textContent = String(index + 1).padStart(2, "0");
  imageLink.append(number);

  const content = document.createElement("div");
  content.className = "service-content";

  const title = document.createElement("h3");
  const titleLink = document.createElement("a");
  titleLink.href = `./${service.slug}.html`;
  titleLink.textContent = service.title;
  title.append(titleLink);

  const description = document.createElement("p");
  description.textContent = service.description;

  const link = document.createElement("a");
  link.className = "service-link";
  link.href = `./${service.slug}.html`;
  link.append(document.createTextNode("Conocer el servicio "));
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(arrow);

  content.append(title, description, link);
  article.append(imageLink, content);
  return article;
}

function createApplianceCard(appliance) {
  const article = document.createElement("article");
  article.className = "appliance-card";

  const imageContainer = document.createElement("div");
  imageContainer.className = "appliance-image";
  if (appliance.photo) {
    const image = document.createElement("img");
    image.alt = appliance.photoAlt;
    image.loading = "lazy";
    image.classList.toggle("photo-composite", ["lavarropas", "microondas"].includes(appliance.slug));
    image.addEventListener("error", () => {
      imageContainer.replaceChildren(createPhotoPlaceholder());
    }, { once: true });
    image.src = appliance.photo;
    imageContainer.append(image);
  } else {
    imageContainer.append(createPhotoPlaceholder());
  }

  const content = document.createElement("div");
  content.className = "appliance-content";

  const title = document.createElement("h2");
  title.textContent = appliance.title;

  const description = document.createElement("p");
  description.textContent = appliance.description;

  const link = document.createElement("a");
  link.className = "service-link";
  link.href = `./${appliance.slug}.html`;
  link.append(document.createTextNode("Ver servicio "));
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(arrow);

  content.append(title, description, link);
  article.append(imageContainer, content);
  return article;
}

function populateLineaBlancaPage(services) {
  if (document.body.dataset.page !== "linea-blanca") return;

  const category = services.find(({ slug }) => slug === "linea-blanca");
  const applianceGrid = document.querySelector("#appliance-grid");
  if (!category || !applianceGrid) {
    throw new Error("No se encontró el contenido de línea blanca doméstica.");
  }
  applianceGrid.replaceChildren(...category.appliances.map(createApplianceCard));
}

function configureContact(contact, service) {
  const contactLink = document.querySelector("#contact-link");
  const contactLabel = document.querySelector("#contact-label");
  const contactDetail = document.querySelector("#contact-detail");
  if (!contactLink || !contactLabel || !contactDetail) return;

  const message = service
    ? `Hola, quisiera consultar por el servicio de ${service.title}.`
    : "Hola, quisiera hacer una consulta.";
  const whatsapp = contact.whatsapp?.replace(/\D/g, "");

  if (whatsapp) {
    contactLink.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
    contactLink.target = "_blank";
    contactLink.rel = "noopener noreferrer";
    contactLabel.textContent = "Escribinos por WhatsApp";
  } else if (contact.email) {
    contactLink.href = `mailto:${contact.email}`;
    contactLabel.textContent = "Escribinos por email";
  } else {
    contactLink.href = `${siteDirectory}contacto.html`;
    contactLabel.textContent = "Ver datos de contacto";
  }

  if (document.body.dataset.page === "contact") {
    document.querySelector("#contact-location").textContent = contact.location;
    contactDetail.textContent = contact.hours;
    const emailLink = document.querySelector("#contact-email");
    emailLink.href = `mailto:${contact.email}`;
    emailLink.textContent = contact.email;
    const phoneLink = document.querySelector("#contact-phone");
    phoneLink.href = `tel:${whatsapp}`;
    phoneLink.textContent = contact.phone;
  } else {
    contactDetail.textContent = [contact.location, contact.hours].filter(Boolean).join(" · ");
  }
}

function addFloatingWhatsApp(contact, service) {
  const whatsapp = contact.whatsapp?.replace(/\D/g, "");
  if (!whatsapp) return;

  const message = service
    ? `Hola, quisiera consultar por el servicio de ${service.title}.`
    : "Hola, quisiera hacer una consulta.";
  const link = document.createElement("a");
  link.className = "whatsapp-float";
  link.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Escribir a TecnoFrío Rosario por WhatsApp al ${contact.phone}`);
  link.title = "Escribinos por WhatsApp";

  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");

  const mark = document.createElementNS("http://www.w3.org/2000/svg", "path");
  mark.setAttribute(
    "d",
    "M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.43-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.22-3.74.99 1-3.65-.24-.37a9.87 9.87 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.46-4.44 9.9-9.89 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.28-.1-.48-.15-.67.15-.2.3-.77.97-.94 1.16-.18.2-.35.23-.65.08-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.28.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34Z",
  );
  mark.setAttribute("fill", "currentColor");
  icon.append(mark);
  link.append(icon);
  document.body.append(link);
}

function addBackToHomeLink() {
  if (document.body.dataset.page === "home") return;

  const brand = document.querySelector(".site-header .brand");
  if (!brand) return;

  const link = document.createElement("a");
  link.className = "back-home-link";
  link.href = "../index.html";
  link.textContent = "← Volver al inicio";
  brand.insertAdjacentElement("afterend", link);
}

function populateServicePage(services) {
  if (document.body.dataset.page !== "service") return null;

  const slug = document.body.dataset.service;
  const service = services.find(({ slug: serviceSlug }) => serviceSlug === slug)
    || services.flatMap(({ appliances = [] }) => appliances).find(({ slug: applianceSlug }) => applianceSlug === slug);
  if (!service) {
    const title = document.querySelector("#service-title");
    title.textContent = "Servicio no encontrado";
    document.querySelector("#service-description").textContent =
      "No encontramos este servicio. Volvé al inicio para elegir otra opción.";
    document.querySelector("#service-photo").hidden = true;
    document.querySelector("#contact-link").hidden = true;
    return null;
  }

  document.title = `TecnoFrío Rosario | ${service.title}`;
  document.querySelector("#service-eyebrow").textContent = "SERVICIO TÉCNICO · ROSARIO";
  document.querySelector("#service-title").textContent = service.title;
  document.querySelector("#service-description").textContent = service.description;

  const image = document.querySelector("#service-photo");
  const imageContainer = image.closest(".service-detail-image");
  image.classList.toggle("photo-composite", ["lavarropas", "microondas"].includes(service.slug));
  if (service.photo) {
    image.hidden = false;
    imageContainer.querySelector(".photo-pending")?.remove();
    image.addEventListener("error", () => {
      image.replaceWith(createPhotoPlaceholder());
    }, { once: true });
    image.src = service.photo;
  } else {
    image.hidden = true;
    imageContainer.append(createPhotoPlaceholder());
  }
  image.alt = service.photoAlt;
  return service;
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("is-open", !isOpen);
});

servicesMenuToggle?.addEventListener("click", () => {
  const isOpen = servicesMenuToggle.getAttribute("aria-expanded") === "true";
  servicesMenuToggle.setAttribute("aria-expanded", String(!isOpen));
  servicesMenu.classList.toggle("is-open", !isOpen);
});

mainNav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle?.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("is-open");
    servicesMenuToggle?.setAttribute("aria-expanded", "false");
    servicesMenu?.classList.remove("is-open");
  }
});

document.addEventListener("click", (event) => {
  if (servicesMenu && !servicesMenu.contains(event.target)) {
    servicesMenu.classList.remove("is-open");
    servicesMenuToggle?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    servicesMenu?.classList.remove("is-open");
    servicesMenuToggle?.setAttribute("aria-expanded", "false");
    mainNav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

emailContactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!emailContactForm.reportValidity()) return;

  const formData = new FormData(emailContactForm);
  const firstName = String(formData.get("firstName")).trim();
  const lastName = String(formData.get("lastName")).trim();
  const email = String(formData.get("email")).trim();
  const message = String(formData.get("message")).trim();
  const subject = encodeURIComponent(`Consulta desde la web - ${firstName} ${lastName}`);
  const body = encodeURIComponent(
    `Nombre: ${firstName}\nApellido: ${lastName}\nEmail: ${email}\n\nConsulta:\n${message}`,
  );
  const recipient = document.querySelector("#contact-email").textContent.trim();
  const mailto = `mailto:${recipient}?subject=${subject}&body=${body}`;
  const emailLink = document.createElement("a");
  emailLink.href = mailto;
  emailLink.hidden = true;
  document.body.append(emailLink);
  emailLink.click();
  emailLink.remove();

  document.querySelector("#email-form-status").textContent =
    "Se abrió tu aplicación de correo. Revisá el mensaje y envialo para completar la consulta.";
});

async function loadSiteContent() {
  try {
    const response = await fetch(`${siteDirectory}data/site.json`);
    if (!response.ok) {
      throw new Error(`No se pudo cargar data/site.json (${response.status}).`);
    }

    const site = await response.json();
    if (serviceGrid) {
      serviceGrid.replaceChildren(...site.services.map(createServiceCard));
    }
    populateLineaBlancaPage(site.services);
    const service = populateServicePage(site.services);
    configureContact(site.contact, service);
    addFloatingWhatsApp(site.contact, service);
  } catch (error) {
    console.error("Error al cargar el contenido del sitio:", error);
    if (serviceGrid) {
      const message = document.createElement("p");
      message.className = "error-message";
      message.textContent = "No pudimos cargar los servicios. Revisá que la página se esté ejecutando desde un servidor local.";
      serviceGrid.replaceChildren(message);
    }
    const applianceGrid = document.querySelector("#appliance-grid");
    if (applianceGrid) {
      const message = document.createElement("p");
      message.className = "error-message";
      message.textContent = "No pudimos cargar los equipos. Revisá que la página se esté ejecutando desde un servidor local.";
      applianceGrid.replaceChildren(message);
    }
  }
}

addBackToHomeLink();
loadSiteContent();
