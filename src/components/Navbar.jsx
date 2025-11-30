import React, { useContext } from 'react'
import "./navbar.css"
import { useNavigate } from 'react-router-dom'
import { MovieContext } from '../App';
const Navbar = () => {
  let {search,setSearch, genre, setGenre} = useContext(MovieContext);
 let  navigate=useNavigate()

 let handleSearch=(e)=>{
let {value}=e.target
    setSearch(value);
 }
  let changeGener=(e)=>{ 
    let {value}=e.target
    setGenre(value);
  }
  return (
    <div>
      <nav class="navbar">
  <div class="logo">MovieDB</div>

  <input type="text" class="search" placeholder="Search movies..." onChange={handleSearch} />

  <select class="genre" onChange={changeGener}>
    <option value="">Select Genre</option>
    <option value="action">Action</option>
    <option value="comedy">Comedy</option>
    <option value="drama">Drama</option>
    <option value="horror">Horror</option>
  </select>

  <button class="add-btn" onClick={()=>navigate("/addmovie")}>+ Add Movie</button>
</nav>
    </div>
  )
}

export default Navbar