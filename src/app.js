const Movie = require("./models/Movie");
const Review = require("./models/Review");
const { parseToEntity, parseToEntityField, format_file } = require("./parser/parser");
const { movieSchema, reviewSchema } = require("./schemas/schemas");

// ===============================
// REPOSITÓRIOS (MEMÓRIA)
// ===============================
let movieRepo = {};   // { id: Movie }
let reviewRepo = {};  // { id: Review }

// ===============================
// MOVIE OPERATIONS
// ===============================

function createMovie(data) {
  const movie = parseToEntity(data, Movie, movieSchema);
  movieRepo[movie.getId()] = movie;
  return movie;
}

function getMovie(id) {
  return movieRepo[id] || null;
}

function updateMovie(id, data) {
  const existing = movieRepo[id];
  if (!existing) return null;

  const updated = parseToEntityField(
    { ...existing, ...data },
    Movie,
    movieSchema
  );

  movieRepo[id] = updated;
  return updated;
}

function putMovie(id, data) {
  if (!movieRepo[id]) return null;

  const movie = parseToEntity(data, Movie, movieSchema);

  movieRepo[id] = movie;

  return movie;
}

function deleteMovie(id) {
  delete movieRepo[id];
}

// ===============================
// REVIEW OPERATIONS
// ===============================

function createReview(data) {
  const review = parseToEntity(data, Review, reviewSchema);
  reviewRepo[review.getId()] = review;
  return review;
}

function getReview(id) {
  return reviewRepo[id] || null;
}

function updateReview(id, data) {
  const existing = reviewRepo[id];
  if (!existing) return null;

  const updated = parseToEntityField(
    { ...existing, ...data },
    Review,
    reviewSchema
  );

  reviewRepo[id] = updated;
  return updated;
}

function putReview(id, data) {
  if (!reviewRepo[id]) return null;

  const review = parseToEntity(data, Review, reviewSchema);

  reviewRepo[id] = review;

  return review;
}

function deleteReview(id) {
  delete reviewRepo[id];
}

function getReviewsByMovie(movieId) {
  return Object.values(reviewRepo).filter(
    (r) => r.movieId === movieId
  );
}

// ===============================
// UNIVERSAL GETTER
// ===============================

function getMoviesWithReviews() {
  return Object.values(movieRepo).map((movie) => {
    const reviews = Object.values(reviewRepo).filter(
      (review) => review.movieId === movie.getId()
    );

    return {
      id: movie.getId(),
      name: movie.name,
      desc: movie.desc,
      director: movie.director,
      year: movie.year,
      genre: movie.genre,
      reviews
    };
  });
}

// ===============================
// BOOTSTRAP (LOAD INICIAL)
// ===============================
function loadInitialData() {
  try {
    const moviesData = format_file("movie_list.json");
    const reviewsData = format_file("review_list.json");

    if (!moviesData || !reviewsData) {
      throw new Error("Erro ao carregar arquivos JSON");
    }

    // garantir array
    const movies = Array.isArray(moviesData) ? moviesData : [moviesData];
    const reviews = Array.isArray(reviewsData) ? reviewsData : [reviewsData];

    // carregar filmes
    movies.forEach((m) => {
      try {
        createMovie(m);
      } catch (err) {
        console.log("Erro ao carregar movie:", err.message);
      }
    });

    // carregar reviews
    reviews.forEach((r) => {
      try {
        createReview(r);
      } catch (err) {
        console.log("Erro ao carregar review:", err.message);
      }
    });

    console.log("✅ Dados iniciais carregados");
  } catch (err) {
    console.log("❌ Falha no bootstrap:", err.message);
  }
}

// ===============================
// EXPORTS
// ===============================
module.exports = {
  createMovie,
  getMovie,
  updateMovie,
  putMovie,
  deleteMovie,

  createReview,
  getReview,
  updateReview,
  putReview,
  deleteReview,
  getReviewsByMovie,

  getMoviesWithReviews,
  loadInitialData
};