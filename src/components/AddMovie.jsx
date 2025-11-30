import React, { useContext, useState } from 'react'
import { MovieContext } from '../App'
import "./addmovie.css"
import { useNavigate } from 'react-router-dom'
const AddMovie = () => {
    let navigate=useNavigate()
    let {movie,setMovie}=useContext(MovieContext)
    let [addMovie,setAddMovie]=useState({
        thumbnail:"",
        year:"",
        cast:"",
        genres:"",
        title:""

    })


    let handleChange=(e)=>{
    let {name,value}=e.target
    setAddMovie({...addMovie,[name]:value})
    }

    let handleSubmit=(e)=>{
         e.preventDefault(); 
let {thumbnail,year,cast,genres,title}=addMovie

const add={
title:title,
 cast: addMovie.cast.split(',').map(c => c.trim()),   
    genres: addMovie.genres.split(',').map(g => g.trim()),
thumbnail:thumbnail,
year:year
}

setMovie([...movie,add])
alert("data submit")
navigate("/")
    }

  return (
    <div className="form-container">
  <form onSubmit={handleSubmit}>

    <div>
      <label>Image URL</label>
      <input type="text" name="thumbnail" onChange={handleChange} />
    </div>

    <div>
      <label>Title</label>
      <input type="text" name="title" onChange={handleChange} />
    </div>

    <div>
      <label>Year</label>
      <input type="number" name="year" onChange={handleChange} />
    </div>

    <div>
      <label>Cast</label>
      <input type="text" name="cast" onChange={handleChange} />
    </div>

    <div>
      <label>Genre</label>
      <input type="text" name="genres" onChange={handleChange} />
    </div>

    <div>
      <input type="submit" value="Add" />
    </div>

  </form>
</div>

  )
}

export default AddMovie