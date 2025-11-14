const toggleBtn = document.getElementById("toggle-mode");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
});

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
}
// Fade in saat halaman load
window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
});

// Tambah fade out sebelum pindah halaman
document.querySelectorAll('a').forEach(link => {
  // hanya untuk link internal
  if(link.hostname === window.location.hostname){
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.href;
      document.body.classList.add('fade-out');
      setTimeout(() => {
        window.location.href = href;
      }, 500); // sama dengan durasi CSS
    });
  }
});
