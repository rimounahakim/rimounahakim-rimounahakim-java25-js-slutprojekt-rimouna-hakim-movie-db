// Visar filmer och personer på sidan
export function displayMovies(movies) {

  // Hämtar container
  const container =
    document.getElementById("movies-container");

  // Tömmer gamla resultat
  container.innerHTML = "";

  // Visar max 10 resultat
  movies.slice(0, 10).forEach(movie => {

    // Skapar div
    const div =
      document.createElement("div");

    // Lägger till CSS klass
    div.classList.add("movie-card");

    // HTML innehåll
    div.innerHTML = `
      <h3>${movie.title || movie.name}</h3>

      <img
        src="https://image.tmdb.org/t/p/w200${movie.poster_path || movie.profile_path}"
        alt="${movie.title || movie.name}"
      >

      <p>
        ${movie.overview || "Ingen beskrivning finns."}
      </p>

      <p>
         ${movie.vote_average || "Ingen rating"}
      </p>
    `;

    // Lägger till på sidan
    container.appendChild(div);
  });
}