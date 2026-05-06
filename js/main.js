// Importerar funktioner från api.js
import {
  getPopularMovies,
  getTopRatedMovies,
  searchMovies
} from "./api.js";

// Importerar UI funktion
import { displayMovies } from "./ui.js";

// Sparar filmer
let currentMovies = [];


// Visar populära filmer
window.showPopular = async function () {

  currentMovies =
    await getPopularMovies();

  displayMovies(currentMovies);
};


// Visar top rated filmer
window.showTopRated = async function () {

  currentMovies =
    await getTopRatedMovies();

  displayMovies(currentMovies);
};


// Hanterar sökning
async function handleSearch() {

  // Hämtar användarens input
  const input =
    document.getElementById("searchInput").value;

  // Om input är tom
  if (input === "") {

    alert("Skriv något!");

    return;
  }

  // Hämtar resultat
  currentMovies =
    await searchMovies(input);

  // Visar resultat
  displayMovies(currentMovies);
}


// Hanterar submit
document
  .getElementById("searchForm")
  .addEventListener("submit", function (e) {

    // Stoppar refresh
    e.preventDefault();

    handleSearch();
  });


// Sorterar filmer
window.sortMovies = function (type) {

  // Kopierar array
  let sorted = [...currentMovies];

  // Sortering A-Z
  if (type === "az") {

    sorted.sort((a, b) =>
      (a.title || a.name)
        .localeCompare(b.title || b.name)
    );
  }

  // Sortering efter rating
  if (type === "rating") {

    sorted.sort((a, b) =>
      b.vote_average - a.vote_average
    );
  }

  // Visar sorterade filmer
  displayMovies(sorted);
};


// Kör direkt när sidan laddas
showPopular();