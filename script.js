(() => {
  if (document.body.classList.contains("home-page")) {
    const formerSections = new Map([
      ["ludoteca", "ludoteca"],
      ["recursos", "recursos"],
      ["herramientas", "herramientas"],
      ["proyectos", "prompts"],
      ["sobre-mi", "sobre-mi"],
    ]);
    const redirectFormerSection = () => {
      const section = formerSections.get(window.location.hash.slice(1));
      if (section) window.location.replace(`${section}/index.html`);
    };

    redirectFormerSection();
    window.addEventListener("hashchange", redirectFormerSection);
  }

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-navigation");

  if (!menuButton || !navigation) return;

  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
})();
