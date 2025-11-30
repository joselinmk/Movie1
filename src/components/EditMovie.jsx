import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MovieContext } from '../App';

const EditMovie = () => {
  const navigate = useNavigate();
  const { movie, setMovie } = useContext(MovieContext);
  const { id } = useParams();

  const [editMovie, setEditMovie] = useState({
    id: null,
    thumbnail: "",
    title: "",
    year: "",
    cast: [],
    genres: []
  });

  useEffect(() => {
    const movieId = Number(id);
    const selected = movie.find(m => m.id === movieId);
    if (selected) {
      setEditMovie({ ...selected });
    }
  }, [movie, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditMovie({ ...editMovie, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedMovie = {
  ...editMovie,
  cast: typeof editMovie.cast === "string"
    ? editMovie.cast.split(",").map(v => v.trim())
    : editMovie.cast,
  genres: typeof editMovie.genres === "string"
    ? editMovie.genres.split(",").map(v => v.trim())
    : editMovie.genres
};

    const updatedMovies = movie.map(m =>
      m.id === updatedMovie.id ? updatedMovie : m
    );

    setMovie(updatedMovies);
    alert("Movie updated!");
    navigate("/");
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div>
          <label>Image URL</label>
          <input type="text" name="thumbnail" value={editMovie.thumbnail} onChange={handleChange} />
        </div>

        <div>
          <label>Title</label>
          <input type="text" name="title" value={editMovie.title} onChange={handleChange} />
        </div>

        <div>
          <label>Year</label>
          <input type="number" name="year" value={editMovie.year} onChange={handleChange} />
        </div>

        <div>
          <label>Cast (comma-separated)</label>
          <input
            type="text"
            name="cast"
            value={Array.isArray(editMovie.cast) ? editMovie.cast.join(", ") : editMovie.cast}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Genres (comma-separated)</label>
          <input
            type="text"
            name="genres"
            value={Array.isArray(editMovie.genres) ? editMovie.genres.join(", ") : editMovie.genres}
            onChange={handleChange}
          />
        </div>

        <div>
          <input type="submit" value="Update" />
        </div>
      </form>
    </div>
  );
};

export default EditMovie;
