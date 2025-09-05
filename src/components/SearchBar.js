import React, { useState } from 'react';
import { FormControl, Dropdown } from 'react-bootstrap';

function SearchBar({ movies,takeInput }) {
    const [, setSearchTerm] = useState('');
    const [suggestions, setSuggestions] = useState([]);

    const handleSearchChange = (event) => {
        const value = event.target.value;
        setSearchTerm(value);
        const filteredMovies = movies.filter(movie =>
            movie.toLowerCase().includes(value.toLowerCase())
        );
        setSuggestions(filteredMovies);
    };

    const handleSelectSuggestion = (selectedMovie) => {
        setSuggestions([])
        takeInput(selectedMovie)
    };

    return (
        <Dropdown show={suggestions.length > 0}>
            <Dropdown.Toggle className='search-bar' as={FormControl}  onChange={handleSearchChange} placeholder="Search..." />
            <Dropdown.Menu >
                {suggestions.map((movie, index) => (
                    <Dropdown.Item key={index} onClick={() => handleSelectSuggestion(movie)}>
                        {movie}
                    </Dropdown.Item>
                ))}
            </Dropdown.Menu>
        </Dropdown>
    );
}

export default SearchBar;