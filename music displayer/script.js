const nm = document.querySelector("h2");
const actor = document.querySelector("#actor");
const genre = document.querySelector("#genre");
const imdb = document.querySelector("#imdb");

fetch(" http://www.omdbapi.com/?i=tt3896198&apikey=a3ca4afd")
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    return response.json();
  })
  .then((data) => {
    if (data.Response === "False") throw new Error(data.Error);
    const poster = document.querySelector("img");
    if (data.Poster !== "N/A") {
    poster.src = data.Poster;
    poster.alt = `${data.Title} poster`;
}
    nm.textContent = data.Title;
    actor.textContent = `Actors: ${data.Actors}`;
    genre.textContent = `Genre: ${data.Genre}`;
    imdb.textContent = `IMDb: ${data.imdbRating}`;
  })
  .catch((error) => {
    console.error(error);
    nm.textContent = "Couldn't load the movie";
  });

