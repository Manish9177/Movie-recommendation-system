import React, { createContext, useState } from 'react'

export let MoviesContext = createContext()

function MoviesContextProvider({children}) {

    let [r_movies,setR_movies] = useState([])

    let updateR_movies= (obj) =>
    {
        setR_movies(obj)
    }
  return (
    <div>
        <MoviesContext.Provider value={[r_movies,updateR_movies]}>
            {children}
        </MoviesContext.Provider>
    </div>
  )
}

export default MoviesContextProvider