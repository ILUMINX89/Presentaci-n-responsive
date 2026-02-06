document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("main section");

  // Función para mostrar una sección específica con animación
  function showSection(targetId) {
    // Primero hacer fade out de la sección actual
    sections.forEach(section => {
      if (section.classList.contains("active")) {
        section.classList.add("fade-out");
        
        // Después de la animación, ocultarla
        setTimeout(() => {
  section.classList.remove("active", "fade-out");
  section.style.display = "none";
}, 500); 

      }
    });

    // Luego hacer fade in de la nueva sección
    setTimeout(() => {
  const targetSection = document.querySelector(targetId);
  if (targetSection) {
    targetSection.style.display = "flex";
    setTimeout(() => {
      targetSection.classList.add("active", "fade-in");
      
      setTimeout(() => {
        targetSection.classList.remove("fade-in");
      }, 500); // ⬅️ Cambiar de 300 a 500
    }, 10);
  }
}, 500);
    // Actualizar el estado activo en la navegación
    links.forEach(link => {
      link.classList.remove("active");
    });
  }

  // Agregar evento click a cada link
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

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