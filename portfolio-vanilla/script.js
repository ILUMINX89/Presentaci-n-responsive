document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("main section");

  // Función para mostrar una sección específica
  function showSection(targetId) {
    // Ocultar todas las secciones
    sections.forEach(section => {
      section.classList.remove("active");
      section.style.display = "none";
    });

    // Mostrar la sección seleccionada
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.style.display = "block";
      targetSection.classList.add("active");
    }

    // Actualizar el estado activo en la navegación
    links.forEach(link => {
      link.classList.remove("active");
    });
  }

  // Agregar evento click a cada link
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // Prevenir recarga de página

      const targetId = link.getAttribute("href");
      showSection(targetId);

      // Marcar el link como activo
      link.classList.add("active");
    });
  });

  // Mostrar home por defecto al cargar
  showSection("#home");
  const homeLink = document.querySelector('nav a[href="#home"]');
  if (homeLink) {
    homeLink.classList.add("active");
  }
});