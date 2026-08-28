(function () {
  "use strict";

  /* ---- Menu mobile ---- */
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open");
    });

    nav.querySelectorAll(".nav__link").forEach(function (link) {
      link.addEventListener("click", function () {
        menuToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  /* ---- Validação de formulário ---- */
  const forms = document.querySelectorAll("[data-form]");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let valid = true;
      const successEl = form.querySelector(".form__success");

      form.querySelectorAll("[required]").forEach(function (field) {
        const errorEl = field.closest(".form__group")?.querySelector(".form__error");
        field.classList.remove("form__input--error");

        if (field.tagName === "SELECT" && !field.value) {
          valid = false;
          field.classList.add("form__input--error");
          if (errorEl) errorEl.textContent = "Selecione uma opção.";
        } else if (!field.value.trim()) {
          valid = false;
          field.classList.add("form__input--error");
          if (errorEl) errorEl.textContent = "Este campo é obrigatório.";
        } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          valid = false;
          field.classList.add("form__input--error");
          if (errorEl) errorEl.textContent = "Informe um e-mail válido.";
        } else if (errorEl) {
          errorEl.textContent = "";
        }
      });

      if (!valid) return;

      const submitBtn = form.querySelector("[type=submit]");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando...";
      }

      setTimeout(function () {
        form.reset();
        if (successEl) successEl.classList.add("is-visible");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.label || "Enviar";
        }
      }, 800);
    });
  });

  /* ---- Marcar link ativo no menu ---- */
  const currentPath = window.location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  document.querySelectorAll(".nav__link[data-nav]").forEach(function (link) {
    const href = link.getAttribute("href")?.replace(/\/index\.html$/, "/").replace(/\.html$/, "") || "";
    if (currentPath.endsWith(href) || (href === "/" && (currentPath.endsWith("/") || currentPath.endsWith("LP")))) {
      link.classList.add("nav__link--active");
    }
  });
})();
