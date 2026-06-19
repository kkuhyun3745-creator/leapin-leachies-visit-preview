const tabs = [...document.querySelectorAll(".tab")];
const posts = [...document.querySelectorAll("[data-post]")];

function activate(id) {
  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.target === id));
  posts.forEach((post) => post.classList.toggle("is-active", post.id === id));
  history.replaceState(null, "", id === "part2" ? "?part=2" : "?part=1");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => activate(tab.dataset.target));
});

document.querySelector(".to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const params = new URLSearchParams(location.search);
if (params.get("part") === "2") {
  activate("part2");
}