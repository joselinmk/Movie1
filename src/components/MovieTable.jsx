import React, { useContext } from 'react'
import "./movietable.css"
import { MovieContext } from '../App';
import { Link } from 'react-router-dom';
const MovieTable = () => {
    let {movie,search, genre}=useContext(MovieContext);
      console.log(movie);

//     const filteredMovies = movie.filter((m) =>
//   m.title.toLowerCase().includes((search).toLowerCase())  
// );


  const term = (search || "").toLowerCase().trim();
  const selectedGenre = (genre || "").toLowerCase().trim();

  const filteredMovies = movie.filter((m) => {
    const title = (m.title || "").toLowerCase();
    const year = (m.year || "").toString().toLowerCase();
    const genres = (m.genres || []).map((g) => (g || "").toLowerCase());

    // match search: if search is empty -> true (no filtering)
    // otherwise match title OR year
    const matchesSearch = !term || title.includes(term) || year.includes(term);

    // match genre: if no genre selected -> true
    // otherwise check if movie's genres includes selectedGenre
    const matchesGenre = !selectedGenre || genres.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });

console.log("Search:", search);
console.log("Filtered:", filteredMovies.length);


  return (
    <div>
        
        <h1>Movie List</h1>
       
                <table className="movie-table">
                    <thead>
                        <tr>
                             <th>image</th>
                            <th>title</th>
                            <th>year</th>
                            <th>cast</th>
                            <th>geners</th>
                           <th>Edit</th>
                           <th>Delete</th>
                        </tr>
                    </thead>
                  <tbody>
                     {filteredMovies.slice(-50).map((m,index)=>{
               return<tr key={index}>
                                 <td>
                                        <img
                                    width={100}
                                    height={100}
                                    src={m.thumbnail || "https://cdn-icons-png.flaticon.com/512/4221/4221419.png"}
                                    alt=""
                                    onError={(e) => (e.target.src = "https://cdn-icons-png.flaticon.com/512/4221/4221419.png")}
                                />
                                </td>
                            <td>{m.title}</td>
                            <td>{m.year}</td>
                            <td>{m.cast.map((c,i)=>{
                                return <p key={i}>{c}</p>
                            })}</td>
                            <td>{m.genres.map((g,i)=>{
                                return <p key={i}>{g}</p>
                            })}</td>
                           <td> <Link to={`/editmovie/${m.id}`}>Edit</Link></td>
                           <td>Delete</td>
                        </tr>
            })
        }
       </tbody>
          </table>  
         </div>
  )
}

export default MovieTable