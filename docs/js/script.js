function toggleMenu() {
  const menuOverlay = document.getElementById("menuOverlay");
  menuOverlay.classList.toggle("active");
}

function toggleAccordion(button) {
  const menuItem = button.parentElement;
  menuItem.classList.toggle("active");
}