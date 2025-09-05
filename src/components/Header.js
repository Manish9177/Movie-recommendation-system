import React, { useContext } from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import './Header.css'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar';
import { useNavigate } from 'react-router-dom';
import { MoviesContext } from '../MoviesContextProvider';

function Header() {

    

    let [,updateR_movies] = useContext(MoviesContext)
    let [movies,setMovies] = useState([])
    let [input,setInput] = useState('')

    let navigate = useNavigate()


    let takeInput = (inp) =>
    {
        setInput(inp)
    }
    
    useEffect(() => {
        axios.get("http://127.0.0.1:5000/movies",)
            .then(response => {
                console.log(response.data)
                setMovies(response.data.movies);
            })
            .catch(error => console.log(error))
        }, [])
    
    useEffect(() => {
      if (input) {
          axios.post("http://127.0.0.1:5000/predict", { data: input })
              .then(response => {
                  updateR_movies(response.data.data);
                  return navigate('/recommend')
              })
              .catch(error => console.log(error))
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [input,navigate])

  return (
    <div className='na1 px-4'>
        <div className='logo'>
            <img src='data:image/jpeg;base64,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' alt='logo'/>
        <ul className='nav'>
            <li className='nav-item'>
                <Link className='nav-link text-white' to='/'>Home</Link>
            </li>
            <li className='nav-item'>
                <Link className='nav-link text-white' to='/'>Genre</Link>
            </li>
            <li className='nav-item'>
                <Link className='nav-link text-white' to='/movies'>Movies</Link>
            </li>
            <li className='nav-item'>
                <Link className='nav-link text-white' to='/login'>Login</Link>
            </li>
        </ul>
        </div>
        <div className='search-bar'>
            <SearchBar movies = {movies} takeInput = {takeInput}/>
        </div>
    </div>
  )
}

export default Header