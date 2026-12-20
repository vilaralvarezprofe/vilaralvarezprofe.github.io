(() => {
  const dialog = document.querySelector('.sample-reader');
  const title = document.querySelector('#sample-reader-title');
  const pages = document.querySelector('#sample-pages');
  const zoom = document.querySelector('.sample-reader-zoom');
  let trigger;

  document.querySelectorAll('[data-sample]').forEach((button) => {
    button.addEventListener('click', () => {
      const sample = document.getElementById(button.dataset.sample);
      trigger = button;
      title.textContent = sample.dataset.title;
      zoom.textContent = 'Ampliar';
      pages.classList.remove('is-expanded');
      pages.replaceChildren(sample.content.cloneNode(true));
      dialog.showModal();
      pages.scrollTo(0, 0);
    });
  });

  zoom.addEventListener('click', () => {
    const expanded = pages.classList.toggle('is-expanded');
    zoom.textContent = expanded ? 'Ajustar' : 'Ampliar';
    pages.scrollLeft = 0;
  });

  document.querySelector('.sample-reader-close').addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') event.stopPropagation();
  });

  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    pages.replaceChildren();
    trigger?.focus();
  });
})();
