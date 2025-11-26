import { useState } from 'react';

const SearchBar = ({ onSearchChange }) => {
    const [inputValue, setInputValue] = useState('');

    const handleChange = (event) => {
        const value = event.target.value;
        setInputValue(value);
        onSearchChange(value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="header-search">
                <span>Search for a city</span>
            </label>
            <input
                type="text"
                id="header-search"
                placeholder="City name"
                name="s"
                value={inputValue}
                onChange={handleChange}
            />
            <button type="submit">Search</button>
        </form>
    );
};

export default SearchBar;