// API key från TMDB
const API_KEY = "1dbaeef8e2af3ba9f76e66d90c858fe0";

// Bas URL
const BASE_URL = "https://api.themoviedb.org/3";


// Hämtar populära filmer
export async function getPopularMovies() {

  try {

    const res = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}`
    );

    // Kontrollerar response
    if (!res.ok) {
      throw new Error("Fel vid hämtning");
    }

    // Gör om till JSON
    const data = await res.json();

    return data.results;

  } catch (error) {

    alert("Något gick fel med API.");

    return [];
  }
}


// Hämtar top rated filmer
export async function getTopRatedMovies() {

  try {

    const res = await fetch(
      `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
    );

    if (!res.ok) {
      throw new Error("Fel vid hämtning");
    }

    const data = await res.json();

    return data.results;

  } catch (error) {

    alert("Något gick fel med API.");

    return [];
  }
}


// Söker filmer och personer
export async function searchMovies(query) {

  try {

    // Hämtar filmer
    const movieRes = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    );

    // Hämtar personer
    const personRes = await fetch(
      `${BASE_URL}/search/person?api_key=${API_KEY}&query=${query}`
    );

    if (!movieRes.ok || !personRes.ok) {
      throw new Error("Fel vid sökning");
    }

    const movieData = await movieRes.json();

    const personData = await personRes.json();

    // Slår ihop filmer + personer
    return [
      ...movieData.results,
      ...personData.results
    ];

  } catch (error) {

    alert("Något gick fel vid sökning.");

    return [];
  }
}