const movies = [
  {
    id: 1,
    title: "The Batman",
    year: 2022,
    genre: ["Hành động", "Tội phạm"],
    poster: "images/batman.jpg",
    desc: "Batman điều tra những vụ án bí ẩn tại Gotham."
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    genre: ["Khoa học", "Hành động"],
    poster: "images/inception.jpg",
    desc: "Đánh cắp thông tin thông qua giấc mơ."
  },
  {
    id: 3,
    title: "Titanic",
    year: 1997,
    genre: ["Tình cảm", "Drama"],
    poster: "images/titanic.jpg",
    desc: "Câu chuyện tình yêu trên con tàu định mệnh."
  }
];

const movieList = document.getElementById("movieList");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");

// ===== RENDER =====
function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}">
      <h4>${movie.title}</h4>
      <p>${movie.year}</p>
    `;
    card.onclick = () => openModal(movie);
    movieList.appendChild(card);
  });
}

// ===== GENRE =====
const genres = [...new Set(movies.flatMap(m => m.genre))];
genres.forEach(g => {
  const label = document.createElement("label");
  label.className = "checkbox-item";
  label.innerHTML = `
    <input type="checkbox" value="${g}">
    <span>${g}</span>
  `;
  genreFilters.appendChild(label);
});

// ===== FILTER =====
function applyFilters() {
  const keyword = searchInput.value.toLowerCase();
  const checked = [...document.querySelectorAll("input[type=checkbox]:checked")]
    .map(cb => cb.value);

  const result = movies.filter(m =>
    m.title.toLowerCase().includes(keyword) &&
    (checked.length === 0 || checked.some(g => m.genre.includes(g)))
  );

  renderMovies(result);
}

searchInput.addEventListener("input", applyFilters);
genreFilters.addEventListener("change", applyFilters);

// ===== MODAL =====
const modal = document.getElementById("movieModal");
const closeBtn = document.getElementById("closeModal");

function openModal(movie) {
  document.getElementById("modalPoster").src = movie.poster;
  document.getElementById("modalTitle").textContent = movie.title;
  document.getElementById("modalInfo").textContent =
    movie.year + " | " + movie.genre.join(", ");
  document.getElementById("modalDesc").textContent = movie.desc;

  modal.style.display = "flex";
}

closeBtn.onclick = () => modal.style.display = "none";

// click ngoài modal để đóng
modal.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

// ESC để đóng
document.addEventListener("keydown", e => {
  if (e.key === "Escape") modal.style.display = "none";
});

// ===== DARK MODE =====
const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

toggle.onclick = () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );
};

renderMovies(movies);
