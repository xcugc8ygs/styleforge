

document.addEventListener("DOMContentLoaded", () => {
  // 1. ESTUDIO INTERACTIVO OC (studio.html)
  const selectHair = document.getElementById("select-hair");
  const selectTop = document.getElementById("select-top");
  const selectBottom = document.getElementById("select-bottom");
  const selectAccessory = document.getElementById("select-accessory");

  const layerHair = document.getElementById("layer-hair");
  const layerTop = document.getElementById("layer-top");
  const layerBottom = document.getElementById("layer-bottom");
  const layerAccessory = document.getElementById("layer-accessory");
  const outfitSummary = document.getElementById("outfit-summary");
  const feedbackMsg = document.getElementById("feedback-msg");

  function updateCharacterLayers() {
    if (!selectHair) return;

    const hairOpt = selectHair.options[selectHair.selectedIndex];
    const topOpt = selectTop.options[selectTop.selectedIndex];
    const bottomOpt = selectBottom.options[selectBottom.selectedIndex];
    const accOpt = selectAccessory.options[selectAccessory.selectedIndex];

    layerHair.textContent = `Cabello: ${hairOpt.value}`;
    layerHair.style.borderLeftColor = hairOpt.dataset.color;

    layerTop.textContent = `Top: ${topOpt.value}`;
    layerTop.style.borderLeftColor = topOpt.dataset.color;

    layerBottom.textContent = `Inferior: ${bottomOpt.value}`;
    layerBottom.style.borderLeftColor = bottomOpt.dataset.color;

    layerAccessory.textContent = `Accesorio: ${accOpt.value}`;
    layerAccessory.style.borderLeftColor = accOpt.dataset.color;

    outfitSummary.textContent = `Conjunto activo: ${topOpt.value} + ${bottomOpt.value}`;
  }

  if (selectHair) {
    [selectHair, selectTop, selectBottom, selectAccessory].forEach((sel) => {
      sel.addEventListener("change", updateCharacterLayers);
    });

    const btnRandom = document.getElementById("btn-random");
    const btnSave = document.getElementById("btn-save");
    const btnLoad = document.getElementById("btn-load");

    btnRandom.addEventListener("click", () => {
      [selectHair, selectTop, selectBottom, selectAccessory].forEach((sel) => {
        sel.selectedIndex = Math.floor(Math.random() * sel.options.length);
      });
      updateCharacterLayers();
      feedbackMsg.textContent = "Combinación aleatoria aplicada al lienzo.";
    });

    btnSave.addEventListener("click", () => {
      const ocData = {
        hair: selectHair.selectedIndex,
        top: selectTop.selectedIndex,
        bottom: selectBottom.selectedIndex,
        accessory: selectAccessory.selectedIndex
      };
      localStorage.setItem("styleforge_saved_oc", JSON.stringify(ocData));
      feedbackMsg.textContent = "Personaje guardado exitosamente en el navegador.";
    });

    btnLoad.addEventListener("click", () => {
      const saved = localStorage.getItem("styleforge_saved_oc");
      if (!saved) {
        feedbackMsg.textContent = "No hay ningún personaje guardado todavía.";
        return;
      }
      const ocData = JSON.parse(saved);
      selectHair.selectedIndex = ocData.hair;
      selectTop.selectedIndex = ocData.top;
      selectBottom.selectedIndex = ocData.bottom;
      selectAccessory.selectedIndex = ocData.accessory;
      updateCharacterLayers();
      feedbackMsg.textContent = "Personaje cargado desde almacenamiento local.";
    });
  }

  // 2. FILTRO DINÁMICO DEL CATÁLOGO (catalog.html)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const catalogCards = document.querySelectorAll(".catalog-card");

  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.filter;
        catalogCards.forEach((card) => {
          if (category === "all" || card.dataset.category === category) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // 3. VALIDACIÓN DE FORMULARIO DE CONTACTO (contact.html)
  const contactForm = document.getElementById("contact-form");
  const formResult = document.getElementById("form-result");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("user-name").value.trim();
      const emailVal = document.getElementById("user-email").value.trim();
      const msgVal = document.getElementById("user-message").value.trim();
      const termsChecked = document.getElementById("terms-check").checked;

      if (!nameVal || !emailVal.includes("@") || !msgVal || !termsChecked) {
        formResult.textContent = "Por favor completa todos los campos correctamente y acepta los términos.";
        formResult.style.color = "#fb923c";
        return;
      }

      formResult.textContent = `¡Gracias, ${nameVal}! Tu sugerencia ha sido registrada correctamente.`;
      formResult.style.color = "#38bdf8";
      contactForm.reset();
    });
  }
});