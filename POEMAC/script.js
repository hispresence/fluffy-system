const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("poemac-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("poemac-theme", isDark ? "dark" : "light");
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
});
