// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (persists in localStorage)
const toggle = document.getElementById("theme-toggle");
const stored = localStorage.getItem("theme");
if (stored === "light") document.body.classList.add("light");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
});

// Small greeting polish for the hero title if desired
// (Uncomment if you want a time-based greeting in the H1)
// const h1 = document.querySelector(".hero h1");
// const hours = new Date().getHours();
// const greet = hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";
// h1.innerHTML = `${greet}, I'm <span class="accent">Shravani Gawade</span> 👋`;