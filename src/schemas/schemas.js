const movieSchema = {
  id: "number",
  name: "string",
  desc: "string",
  director: "string",
  year: "number",
  genre: "string",
};

const reviewSchema = {
    id: "number",
    movieId: "number",
    rating: "number",
    comment: "string"
};

module.exports = {
    movieSchema, reviewSchema
}