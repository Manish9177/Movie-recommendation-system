import React, { useContext, useEffect, useState } from 'react';
import { MoviesContext } from '../MoviesContextProvider';
import axios from 'axios';
import './Recommend.css'

const API_KEY = 'api_key=ca2e95120e782424e1939fe534581e7a';
const IMAGE_URL = 'https://image.tmdb.org/t/p/w500/';

function Recommend() {
  const [movies, setMovies] = useState([]);
  const [r_movies,updateR_movies] = useContext(MoviesContext);

  useEffect(() => {
    // Convert strings to numbers
    const movieIds = r_movies.map(str => parseInt(str));
    setMovies([])
    movieIds.forEach(movieId => {
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}?${API_KEY}&language=en-US`)
        .then(response => {
          
          setMovies(prevMovies => [...prevMovies, response.data]);

        })
        .catch(err => {
          console.log(err);
        });
    });
  }, [r_movies,updateR_movies]);

  return (
    <div>
      <div className='movies1 m-2'>
        {movies.map((movie, index) => (
          <div key={index} className='card  bg-dark vertical-card1'>
            <img className='card-img-top' src={IMAGE_URL + movie.poster_path} alt='movie' />
            <div className='card-body bg-dark b-black'>
              <p className='card-title text-white'>{movie.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recommend;
