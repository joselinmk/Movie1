import React, { useContext } from 'react'
import { MovieContext } from '../App';
import MovieTable from './MovieTable';
import Navbar from './Navbar';

const Home = () => {
  let {movie}=useContext(MovieContext);

  
  return ( <div>
  
  <MovieTable movie={movie} > </MovieTable>
  </div>)
}

export default Home