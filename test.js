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
  updateMovie,
  updateReview,
  putMovie,
  putReview,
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

// ===============================
// 🔧 PUT TESTS (Movie)
// ===============================

// 17. updateMovie válido
updateMovie(movie.getId(), {
  name: "Inception Updated"
});

test(
  "Update Movie válido",
  "Inception Updated",
  getMovie(movie.getId()).name
);

// 18. updateMovie parcial
updateMovie(movie.getId(), {
  genre: "Drama"
});

test(
  "Update Movie parcial",
  "Drama",
  getMovie(movie.getId()).genre
);

// 19. updateMovie inexistente
const resultUpdateInvalido = updateMovie(9999, {
  name: "Ghost Movie"
});

test(
  "Update Movie inexistente",
  null,
  resultUpdateInvalido
);

// 20. updateMovie tipo inválido
try {
  updateMovie(movie.getId(), {
    year: "dois mil e dez"
  });

  test("Update Movie tipo inválido", true, false);
} catch (e) {
  test("Update Movie tipo inválido", true, true);
}

// ===============================
// 🔧 PUT TESTS (Review)
// ===============================

// 21. updateReview válido
updateReview(rawReview.id, {
  rating: 3
});

test(
  "Update Review válido",
  3,
  getReview(rawReview.id).rating
);

// 22. updateReview comentário
updateReview(rawReview.id, {
  comment: "Updated review"
});

test(
  "Update Review comentário",
  "Updated review",
  getReview(rawReview.id).comment
);

// 23. updateReview inexistente
const reviewInvalida = updateReview(9999, {
  rating: 1
});

test(
  "Update Review inexistente",
  null,
  reviewInvalida
);

// 24. updateReview tipo inválido
try {
  updateReview(rawReview.id, {
    rating: "excelente"
  });

  test("Update Review tipo inválido", true, false);
} catch (e) {
  test("Update Review tipo inválido", true, true);
}

// ===============================
// 25. delete movie
// ===============================
deleteMovie(movie.getId());

test(
  "Delete Movie (App)",
  true,
  getMovie(movie.getId()) === null
);

// ===============================
// 26. delete review
// ===============================
deleteReview(rawReview.id);

test(
  "Delete Review (App)",
  true,
  getReview(rawReview.id) === null
);

// ===============================
// 27. estabilidade geral
// ===============================
test(
  "Sistema estável após operações",
  true,
  Array.isArray(getMoviesWithReviews())
);