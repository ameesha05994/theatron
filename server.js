const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
const USERS = { admin: "1234" };
let movies = [{ id:1, title:"Dune: Part Two", year:2024, genre:"Sci-Fi", rating:8.5,director:"Denis" , poster:"https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05.jpg"},
{ id:2, title:"Inception", year:2010, genre:"Sci-Fi", rating:8.8,director:"Christopher Nolan", poster:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5 Uge.jpg" },
{ id:3, title:"Interstellar", year:2014, genre:"Sci-Fi", rating:8.7,director:"Christopher Nolan", poster:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvI x.jpg" },
{ id:4, title:"The Dark Knight", year:2008, genre:"Action", rating:9.0,director:"Christopher Nolan", poster:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
{ id:5, title:"The Godfather", year:1972, genre:"Crime", rating:9.2 ,director:"Francis Ford Coppola",poster:"https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLLeHClarADY.jpg" },
{ id:6, title:"Pulp Fiction", year:1994, genre:"Crime", rating:8.9,director:"Quentin Tarantino", poster:"https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
{ id:7, title:"Oppenheimer", year:2023, genre:"Drama", rating:8.9,director:"Christopher Nolan", poster:"https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
{ id:8, title:"The Shawshank Redemption", year:1994, genre:"Drama", rating:9.3,director:"Frank Darabont", poster:"https://image.tmdb.org/t/p/w500/lyQBXzOQSuE59IsHyhrp0qIiPAz.jpg" },
{ id:9, title:"Parasite", year:2019, genre:"Thriller", rating:8.5,director:"Bong Joon-ho", poster:"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
{ id:10, title:"Spirited Away", year:2001, genre:"Animation", rating:8.6,director:"Hayao Miyazaki", poster:"https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg" },
{ id:11, title:"Forrest Gump", year:1994, genre:"Drama", rating:8.8,director:"Robert Zemeckis", poster:"https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg" },
{ id:12, title:"The Matrix", year:1999, genre:"Action", rating:8.7,director:"LanaWachowski", poster:"https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
{ id:13, title:"Joker", year:2019, genre:"Thriller", rating:8.4,director:"Todd Phillips", poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
{ id:14, title:"Whiplash", year:2014, genre:"Drama", rating:8.5,director:"Damien Chazelle", poster:"https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg" },
{ id:15, title:"Goodfellas", year:1990, genre:"Crime", rating:8.7,director:"Martin" , poster:"https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3k.jpg"}];let nextId = 16;

app.post("/api/login", (req, res) => {
const { username, password } = req.body;
if (USERS[username] && USERS[username] === password) res.json({ ok: true });
else res.status(401).json({ ok: false, error: "Wrong username or password" });
});
app.get("/api/movies", (req, res) => {const search = req.query.search || "";
const genre = req.query.genre || "";
let results = movies;
if (search) results = results.filter(m =>
m.title.toLowerCase().includes(search.toLowerCase()));
if (genre) results = results.filter(m => m.genre === genre);
res.json({ movies: results });
});
app.post("/api/movies", (req, res) => {
const { title, year, genre, rating, director, poster } = req.body;
if (!title || !year || !genre || !rating || !director) return res.status(400).json({ error:
"Missing fields" });
const movie = { id: nextId++, title, year: +year, genre, rating: +rating, director,
poster: poster || "" };
movies.push(movie);
res.json({ ok: true, movie });
});
app.delete("/api/movies/:id", (req, res) => {
const id = +req.params.id;
const before = movies.length;
movies = movies.filter(m => m.id !== id);
movies.length < before ? res.json({ ok: true }) : res.status(404).json({ error: "Notfound" });});
app.listen(3000, () => console.log("f z ’` ˜~ ˘ ˆ— Theatron: http://localhost:3000"));