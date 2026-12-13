const burger = document.getElementById("bg");
const links = document.getElementById("links");

function toggleMenu(open) {
  burger.classList.toggle("open", open);
  links.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}

burger.addEventListener("click", () => {
  toggleMenu(!links.classList.contains("open"));
});

links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") toggleMenu(false);
});

document.getElementById("f").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("n").value;
  document.getElementById("msg").textContent =
    "Thanks, " + name + "! Your message is ready to send.";
  e.target.reset();
});

const lightbox = document.getElementById("lightbox");
const preview = lightbox.querySelector("img");
const caption = document.getElementById("lbCaption");
const certs = Array.from(document.querySelectorAll(".cert-grid img"));
let current = 0;

function showCert(index) {
  current = (index + certs.length) % certs.length;
  preview.src = certs[current].src;
  caption.textContent =
    certs[current].alt.replace(" certificate", "") +
    " (" +
    (current + 1) +
    " of " +
    certs.length +
    ")";
  lightbox.classList.add("show");
}

function closeLightbox() {
  lightbox.classList.remove("show");
}

certs.forEach((img, i) => img.addEventListener("click", () => showCert(i)));
document
  .getElementById("lbPrev")
  .addEventListener("click", () => showCert(current - 1));
document
  .getElementById("lbNext")
  .addEventListener("click", () => showCert(current + 1));
document.getElementById("lbClose").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;
  if (e.key === "ArrowLeft") showCert(current - 1);
  if (e.key === "ArrowRight") showCert(current + 1);
  if (e.key === "Escape") closeLightbox();
});