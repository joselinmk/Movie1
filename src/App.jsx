import React, { createContext, useEffect, useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import axios from 'axios'
import Layout from './components/Layout';
import AddMovie from './components/AddMovie';
import EditMovie from './components/EditMovie';
export const MovieContext=createContext();
const App = () => {
  
    let route=createBrowserRouter([
        {
            path:"/",
            element:<Layout></Layout>,
            children:[
                {
                path:"",
                element:<Home></Home>
              },
              {
                path:"/addmovie",
                element:<AddMovie></AddMovie>
              },
              {
                path:"/editmovie/:id",
                element:<EditMovie></EditMovie>
              }
            ]
        }
    ])
    
    let [movie,setMovie]=useState([]);
    let [search,setSearch]=useState("");
    let [genre,setGenre]=useState(""); 

    useEffect(()=>{
  
     let fetchMovie=async()=>{
        try {
      let {data}=  await axios.get("https://raw.githubusercontent.com/prust/wikipedia-movie-data/master/movies.json")
      const moviedata=data.map((movie,index)=>({...movie,id:index+1}))
      setMovie(moviedata);
    
    } catch (error) {
      
    }
  }
    fetchMovie()},[])
    


  return (
    <div>
      <MovieContext.Provider value={{movie,setMovie,search,setSearch, genre, setGenre }}>
        <RouterProvider router={route}>

      </RouterProvider>
      </MovieContext.Provider>
      
      <div>
      </div>
    </div>
  )
}

export default App