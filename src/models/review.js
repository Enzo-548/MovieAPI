const Entity = require("./Entity"); // ajuste o caminho se necessário
class Review extends Entity {
  constructor(id = null, movieId = null, rating = null, comment = null) {
    super(id);

    this.movieId = movieId;
    this.rating = rating;
    this.comment = comment;
    }
  // ===============================
  // GETTERS
  // ===============================
  getId() {
    return this.id;
    }
  getMovieId() {
    return this.movieId;
    }
  getRating() {
    return this.rating;
    }
  getComment() {
    return this.comment;
    }
  // ===============================
  // SETTERS
  // ===============================
  setMovieId(movieId) {
    this.movieId = movieId;
    }
  setRating(rating) {
    this.rating = rating;
    }
  setComment(comment) {
    this.comment = comment;
    }
}

module.exports = Review