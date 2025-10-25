import { useState } from "react";

function App() {
  const initialMovies = [
    {
      id: 1,
      title: "Inception",
      description: "Un voleur infiltre les rêves pour voler des secrets.",
      posterURL: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
      rating: 8
    },
    {
      id: 2,
      title: "Interstellar",
      description: "Des astronautes traversent un trou de ver pour sauver l’humanité.",
      posterURL: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      rating: 9
    },
    {
      id: 3,
      title: "Gladiator",
      description: "Un général romain trahi devient gladiateur et héros.",
      posterURL: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
      rating: 9
    },
    {
      id: 4,
      title: "The Dark Knight",
      description: "Batman affronte le chaos incarné : le Joker.",
      posterURL: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      rating: 10
    },
    {
      id: 5,
      title: "Titanic",
      description: "Une romance tragique à bord du célèbre paquebot.",
      posterURL: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      rating: 8
    },
    {
      id: 6,
      title: "Avatar",
      description: "Un humain découvre la planète Pandora et les Na'vi.",
      posterURL: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
      rating: 7
    },
    {
      id: 7,
      title: "Joker",
      description: "L'origine chaotique du célèbre antagoniste.",
      posterURL: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
      rating: 9
    }
  ];

  const [movies, setMovies] = useState(initialMovies);
  const [newMovie, setNewMovie] = useState({ title: "", description: "", posterURL: "", rating: 0 });
  const [filter, setFilter] = useState({ title: "", rating: 0 });

  const addMovie = () => {
    if (!newMovie.title || !newMovie.posterURL) return alert("Titre et image obligatoires !");
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.rating >= filter.rating
  );

  return (
    <div style={{ fontFamily: "Arial", background: "#111", color: "#fff", minHeight: "100vh", textAlign: "center", padding: "20px" }}>
      <h1 style={{ fontSize: "2.5rem", color: "#ffcc00", textShadow: "0 0 10px #ffcc00" }}>
        🎬 Cinéma App – ⚓ YFZ 2025 Bulba
      </h1>

      <div style={{ margin: "20px auto", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
        <input type="text" placeholder="Titre du film" value={newMovie.title} onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })} />
        <input type="text" placeholder="Description" value={newMovie.description} onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })} />
        <input type="text" placeholder="URL de l'affiche" value={newMovie.posterURL} onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })} />
        <input type="number" min="0" max="10" placeholder="Note" value={newMovie.rating} onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })} />
        <button onClick={addMovie} style={{ background: "#ffcc00", border: "none", padding: "8px", cursor: "pointer" }}>Ajouter</button>
      </div>

      <div style={{ margin: "20px auto", display: "flex", gap: "10px", justifyContent: "center" }}>
        <input type="text" placeholder="Filtrer par titre" value={filter.title} onChange={(e) => setFilter({ ...filter, title: e.target.value })} />
        <input type="number" min="0" max="10" placeholder="Note min" value={filter.rating} onChange={(e) => setFilter({ ...filter, rating: Number(e.target.value) })} />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
        {filteredMovies.map((movie) => (
          <div key={movie.id} style={{ width: "220px", background: "#222", borderRadius: "10px", padding: "10px", boxShadow: "0 0 10px #000" }}>
            <img src={movie.posterURL} alt={movie.title} style={{ width: "100%", height: "330px", objectFit: "cover", borderRadius: "8px" }} />
            <h3 style={{ color: "#ffcc00" }}>{movie.title}</h3>
            <p>{movie.description}</p>
            <p>⭐ {movie.rating}/10</p>
            <button onClick={() => deleteMovie(movie.id)} style={{ background: "#e60000", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}>
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
