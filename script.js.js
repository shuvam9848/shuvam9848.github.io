// Caesar cipher (shift 3): encrypt and decrypt the name
const title = document.getElementById("name");
const button = document.getElementById("cipher");
let encrypted = false;

const shift = (text, n) => text.replace(/[a-z]/gi, c => {
  const base = c <= "Z" ? 65 : 97;
  return String.fromCharCode((c.charCodeAt(0) - base + n + 26) % 26 + base);
});

button.addEventListener("click", () => {
  encrypted = !encrypted;
  title.textContent = shift(title.textContent, encrypted ? 3 : -3);
  button.textContent = encrypted ? "Decrypt my name" : "Encrypt my name";
});

// Fade sections in as they scroll into view
const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.remove("hidden");
    watcher.unobserve(entry.target);
  }
}));
document.querySelectorAll("section").forEach(section => {
  section.classList.add("reveal", "hidden");
  watcher.observe(section);
});