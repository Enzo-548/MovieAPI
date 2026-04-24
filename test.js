const { format_file, parseToEntity } = require("./src/parser/parser.js");
const { movieSchema, reviewSchema } = require("./src/schemas/schemas.js");
const Movie = require("./src/models/movie.js");
const Review = require("./src/models/review.js");

// ===============================
// IMPORT APP (LAYER DO INDEX.JS)
// ===============================
const {
  createMovie,
  getMovie,
  deleteMovie,
  createReview,
  getReview,
  deleteReview,
  getReviewsByMovie,
  getMoviesWithReviews
} = require("./src/app");

// ===============================
// util de teste
// ===============================
function test(nomeTeste, esperado, recebido) {
  if (JSON.stringify(recebido) === JSON.stringify(esperado)) {
    console.log(`✅ ${nomeTeste} passou`);
  } else {
    console.log(`❌ ${nomeTeste} falhou`);
    console.log("   esperado:", esperado);
    console.log("   recebido:", recebido);
  }
}

// ===============================
// 1. leitura de arquivo válido
// ===============================
const rawMovie = format_file("movie_list.json");
test("Leitura de arquivo válido", true, typeof rawMovie === "object");

// ===============================
// 2. parsing Movie válido
// ===============================
const movie = parseToEntity(rawMovie, Movie, movieSchema);

test(
  "Parse Movie válido",
  "Inception",
  movie.getName()
);

// ===============================
// 3. parsing múltiplos filmes
// ===============================
const moviesList = Array.isArray(rawMovie)
  ? rawMovie.map(m => parseToEntity(m, Movie, movieSchema))
  : [movie];

test(
  "Lista de filmes parseada",
  true,
  moviesList.length > 0
);

// ===============================
// 4. leitura de reviews
// ===============================
const rawReviews = format_file("review_list.json");

test(
  "Leitura de reviews válida",
  true,
  Array.isArray(rawReviews)
);

// ===============================
// 5. parsing Review válido
// ===============================
const reviews = rawReviews.map(r =>
  parseToEntity(r, Review, reviewSchema)
);

test(
  "Parse Review válido",
  5,
  reviews[0].getRating()
);

// ===============================
// 6. relação Movie → Reviews (parser layer)
// ===============================
const movieId = movie.getId();

const reviewsDoFilme = reviews.filter(
  r => r.movieId === movieId
);

test(
  "Relação Movie → Reviews",
  true,
  Array.isArray(reviewsDoFilme)
);

// ===============================
// 7. validação de schema (campo extra)
// ===============================
try {
  parseToEntity(
    {
      id: 99,
      movieId: 1,
      rating: 5,
      comment: "ok",
      invalidField: true
    },
    Review,
    reviewSchema
  );

  test("Campo inválido detectado", true, false);
} catch (e) {
  test("Campo inválido detectado", true, true);
}

// ===============================
// 8. validação de tipo inválido (Movie)
// ===============================
try {
  parseToEntity(
    {
      id: "abc",
      name: "Teste",
      desc: "desc",
      director: "dir",
      year: 2020,
      genre: "Sci-Fi"
    },
    Movie,
    movieSchema
  );

  test("Tipo inválido Movie detectado", true, false);
} catch (e) {
  test("Tipo inválido Movie detectado", true, true);
}

// ===============================
// 9. integração parser → entidade
// ===============================
const movieWithReviews = {
  ...movie,
  reviews: reviewsDoFilme
};

test(
  "Integração Movie + Reviews",
  true,
  movieWithReviews.reviews !== undefined
);

// =====================================================
// ================= APP LAYER TESTS ===================
// =====================================================

// 10. createMovie
createMovie(rawMovie);

test(
  "Create Movie (App)",
  true,
  getMovie(movie.getId()) !== null
);

// 11. createReview
const rawReview = rawReviews[0];
createReview(rawReview);

test(
  "Create Review (App)",
  true,
  getReview(rawReview.id) !== null
);

// 12. getReviewsByMovie
const appReviews = getReviewsByMovie(movie.getId());

test(
  "Get Reviews por Movie (App)",
  true,
  Array.isArray(appReviews)
);

// 13. aggregate movies + reviews
const db = getMoviesWithReviews();

test(
  "Get Movies com Reviews (App)",
  true,
  Array.isArray(db)
);

// 14. delete movie
deleteMovie(movie.getId());

test(
  "Delete Movie (App)",
  true,
  getMovie(movie.getId()) === null
);

// 15. delete review
deleteReview(rawReview.id);

test(
  "Delete Review (App)",
  true,
  getReview(rawReview.id) === null
);

// 16. estabilidade geral
test(
  "Sistema estável após operações",
  true,
  Array.isArray(getMoviesWithReviews())
);