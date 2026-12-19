(() => {
  const link = document.querySelector(".prompt-sample-link");
  const viewer = document.querySelector(".sample-viewer");
  if (typeof viewer.showModal !== "function") return;

  const pane = viewer.querySelector(".sample-viewer-image");
  const zoom = viewer.querySelector(".sample-viewer-zoom");
  const image = link.querySelector("img").cloneNode();
  image.loading = "eager";
  link.setAttribute("aria-haspopup", "dialog");

  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!pane.contains(image)) pane.append(image);
    pane.classList.remove("is-zoomed");
    zoom.textContent = "Ampliar";
    viewer.showModal();
    pane.scrollTo(0, 0);
  });

  zoom.addEventListener("click", () => {
    const enlarged = pane.classList.toggle("is-zoomed");
    zoom.textContent = enlarged ? "Ajustar" : "Ampliar";
    if (!enlarged) pane.scrollTo(0, 0);
  });

  viewer.addEventListener("close", () => link.focus({ preventScroll: true }));
})();
