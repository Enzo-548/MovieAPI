const express = require("express");

const {
  getMovie,
  createMovie,
  updateMovie,
  putMovie,
  deleteMovie,
  getReview,
  createReview,
  updateReview,
  putReview,
  deleteReview,
  getReviewsByMovie,
  getMoviesWithReviews,
  loadInitialData
} = require("./src/app");

const app = express();
const PORT = 8080;

loadInitialData();

// ===============================
// MIDDLEWARE
// ===============================
app.use(express.json());

// ===============================
// MOVIES
// ===============================

app.get("/movies", (req, res) => {
  res.json(getMoviesWithReviews());
});

app.get("/movies/:id", (req, res) => {
  const movie = getMovie(req.params.id);

  if (!movie) {
    throw Object.assign(new Error("Movie not found"), { statusCode: 404 });
  }

  res.json(movie);
});

app.post("/movies", (req, res) => {
  const movie = createMovie(req.body);
  res.status(201).json(movie);
});

app.patch("/movies/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const updated = updateMovie(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/movies/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const updated = putMovie(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/movies/:id", (req, res) => {
  const movie = getMovie(req.params.id);

  if (!movie) {
    throw Object.assign(new Error("Movie not found"), { statusCode: 404 });
  }

  deleteMovie(req.params.id);
  res.sendStatus(204);
});

// ===============================
// REVIEWS
// ===============================

app.get("/reviews/:id", (req, res) => {
  const review = getReview(req.params.id);

  if (!review) {
    throw Object.assign(new Error("Review not found"), { statusCode: 404 });
  }

  res.json(review);
});

app.get("/movies/:id/reviews", (req, res) => {
  const movieId = Number(req.params.id);
  res.json(getReviewsByMovie(movieId));
});

app.post("/reviews", (req, res) => {
  const review = createReview(req.body);
  res.status(201).json(review);
});

app.patch("/reviews/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const updated = updateReview(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: "Review not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/reviews/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const updated = putReview(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: "Review not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/reviews/:id", (req, res) => {
  const review = getReview(req.params.id);

  if (!review) {
    throw Object.assign(new Error("Review not found"), { statusCode: 404 });
  }

  deleteReview(req.params.id);
  res.sendStatus(204);
});

// ===============================
// DATABASE DUMP (AGREGADO)
// ===============================
app.get("/database", (req, res) => {
  res.json(getMoviesWithReviews());
});

// ===============================
// 404 HANDLER
// ===============================
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ===============================
// ERROR HANDLER
// ===============================
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;

  res.status(status).json({
    error: err.message || "Internal server error"
  });
});

// ===============================
// START SERVER
// ===============================
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});