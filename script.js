function toggleMenu() {
  const nav = document.getElementById("mainMenu");
  if (nav) {
    nav.classList.toggle("active");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("تم استلام طلبك بنجاح، سنتواصل معك قريباً.");
      form.reset();
    });
  });
});