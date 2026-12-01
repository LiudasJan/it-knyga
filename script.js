const STORY_IMAGES = [
   "stories/story-01.jpg",
   "stories/story-02.jpg",
   "stories/story-03.jpg",
   "stories/story-04.jpg",
   "stories/story-05.jpg",
   "stories/story-06.jpg"
];

const $ = (selector, root = document) => root.querySelector(selector);

function renderStories() {
  const grid = $("#storiesGrid");
  if (!grid || !STORY_IMAGES.length) return;

    grid.innerHTML = STORY_IMAGES.map((src, index) => `
        <a class="story-card"
          href="https://www.instagram.com/stories/highlights/18075757547528865/"
          target="_blank">

          <img src="${src}" alt="Skaitytojo pasidalinimas apie knygą ${index + 1}" loading="lazy" />
        </a>
    `).join("");
}

function initMenu() {
  const button = $("#menuToggle");
  const nav = $("#navLinks");
  if (!button || !nav) return;

  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  renderStories();
  initMenu();
});
