(() => {
  const prompt = document.querySelector(".prompt-text");
  const button = document.querySelector(".prompt-copy");
  const status = document.querySelector(".prompt-copy-status");

  // Recupera las marcas del texto original a partir de los bloques de la ficha.
  const text = Array.from(prompt.children, (block) => {
    if (block.matches("h3")) return `## ${block.textContent}`;
    if (block.matches("h4")) return `### ${block.textContent}`;
    if (block.matches("ul")) {
      return Array.from(block.children, (item) => `- ${item.textContent}`).join("\n");
    }
    return block.textContent;
  }).join("\n\n");

  function copyWithSelection() {
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.position = "absolute";
    field.style.opacity = "0";
    button.after(field);
    field.focus({ preventScroll: true });
    field.select();
    try {
      return document.execCommand("copy");
    } finally {
      field.remove();
      button.focus({ preventScroll: true });
    }
  }

  button.hidden = false;
  button.addEventListener("click", async () => {
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      let copied = false;
      try {
        copied = copyWithSelection();
      } catch {
        // Algunos navegadores impiden la copia automática.
      }
      if (!copied) {
        status.textContent = "Selecciona el texto del prompt para copiarlo manualmente.";
        return;
      }
    }
    status.textContent = "Prompt copiado";
  });
})();
