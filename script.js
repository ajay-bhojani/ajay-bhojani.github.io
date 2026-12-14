(() => {
  const destination = "https://ajaybhojaniab.cv";

  // Replace the current history entry so the Back button doesn't return
  // visitors to this redirect page.
  window.setTimeout(() => {
    window.location.replace(destination);
  }, 250);
})();
