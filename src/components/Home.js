import React from 'react'
import { useState,useEffect } from 'react';
import './Home.css'

import { Link } from 'react-router-dom';
function Home() {
  const [movies, setMovies] = useState([]);
  const [rated,setRated] = useState([])
  const API_KEY = 'api_key=ca2e95120e782424e1939fe534581e7a';
  const IMAGE_URL = 'https://image.tmdb.org/t/p/w500/';

  useEffect(() => {
    fetch('https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&'+API_KEY)
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);

  

  useEffect(()=>{
    fetch('https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1&'+API_KEY)
  .then(response => response.json())
  .then(data => setRated(data.results))
  .catch(err => console.error(err));
  },[])


  
  return (
    <div>
      <div className='mt-4'>
      <div className='f1  mx-5 my-3'>
        <h4 className='text-white'>Trending..</h4>
        <Link className='nav-link text-white' to='/movies'>View more {'»'}</Link>
      </div>
      <div className='movies m-2'>
        {
          movies.slice(0, 12).map((movie, index) => (
          <div key={index} className='card  bg-dark vertical-card'>
            <img className='card-img-top' src={IMAGE_URL + movie.poster_path} alt='movie' />
            <div className='card-body bg-dark b-black'>
              <p className='card-title text-white'>{movie.title}</p>
            </div>
          </div>
        ))}
    </div>
    </div>
    <div className='my-5'>
      <div className='f1  mx-5 my-3'>
        <h4 className='text-white'>Top Rated..</h4>
        <Link className='nav-link text-white' to='/movies'>View more {'»'}</Link>
      </div>
      <div className='movies m-2'>
        {
          rated.slice(0, 12).map((movie, index) => (
          <div key={index} className='card  bg-dark vertical-card'>
            <img className='card-img-top' src={IMAGE_URL + movie.poster_path} alt='movie' />
            <div className='card-body bg-dark b-black'>
              <p className='card-title text-white'>{movie.title}</p>
            </div>
          </div>
        ))}
    </div>
    </div>
    </div>
  );
}

export default Home