const tabs = document.querySelectorAll(".tabs a");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    let target = tab.dataset.tab;

    contents.forEach(c => c.style.display = "none");
    document.getElementById(target).style.display = "block";

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

const dots = document.querySelectorAll(".dot");

dots.forEach(dot => {
    dot.addEventListener("click", () => {
        dots.forEach(d => d.classList.remove("active"));
        dot.classList.add("active");
    });
});

let pages_button = document.querySelector(".pages-button")
pages_button.addEventListener("click", ()=>{
    pages_button.classList.add(".pages-button-green")
})