(() => {
  const link = document.querySelector(".prompt-sample-link");
  const viewer = document.querySelector(".sample-viewer");
  if (typeof viewer.showModal !== "function") return;

  link.setAttribute("aria-haspopup", "dialog");

  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!viewer.querySelector("img")) {
      const image = link.querySelector("img").cloneNode();
      image.loading = "eager";
      viewer.prepend(image);
    }
    viewer.showModal();
  });

  viewer.addEventListener("close", () => link.focus({ preventScroll: true }));
})();
