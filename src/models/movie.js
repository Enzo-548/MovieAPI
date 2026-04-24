const Entity = require("./Entity"); // ajuste o caminho se necessário
class Movie extends Entity {
  constructor(
    id = null,
    name = null,
    desc = null,
    director = null,
    year = null,
    genre = null
  ) {
    super(id);

    this.name = name;
    this.desc = desc;
    this.director = director;
    this.year = year;
    this.genre = genre;
  }

  // ===============================
  // GETTERS
  // ===============================
  getId() { return this.id; }
  getName() { return this.name; }
  getDesc() { return this.desc; }
  getDirector() { return this.director; }
  getYear() { return this.year; }
  getGenre() { return this.genre; }

  // ===============================
  // SETTERS
  // ===============================
  setName(name) { this.name = name; }
  setDesc(desc) { this.desc = desc; }
  setDirector(director) { this.director = director; }
  setYear(year) { this.year = year; }
  setGenre(genre) { this.genre = genre; }
}

module.exports = Movie;