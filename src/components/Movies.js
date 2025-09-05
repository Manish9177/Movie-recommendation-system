import React from 'react'
import { useState,useEffect } from 'react';

function Movies() {
  const [movies, setMovies] = useState([]);
  const API_KEY = 'api_key=ca2e95120e782424e1939fe534581e7a';
  const Base_URL = 'https://api.themoviedb.org/3';
  const API_URL = Base_URL + '/discover/movie?sort_by=revenue.acs&' + API_KEY;
  const IMAGE_URL = 'https://image.tmdb.org/t/p/w500/';

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(error => {
        console.error('Error fetching data:', error);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [API_URL]);

  return (
    <div className='my-4'>
      <h4 className='mx-5 my-3 text-white'>All Movies</h4>
      <div className='movies'>
      {
          movies.map((movie, index) => (
          <div key={index} className='card  bg-dark vertical-card'>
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

export default Movies