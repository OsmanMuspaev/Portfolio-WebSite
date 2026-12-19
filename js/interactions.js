// Suppress browser drag previews without interfering with taps, range inputs or scene rotation.
for (const element of document.querySelectorAll('a, img')) element.draggable = false;
document.addEventListener('dragstart', event => {
  if (event.target instanceof Element && event.target.closest('a, img, svg, button, canvas')) event.preventDefault();
});
