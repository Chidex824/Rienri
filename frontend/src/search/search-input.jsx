import React, { useState } from 'react';
import './search-input.css';

export default function SearchInput({ onSearch }) {
    const [query, setQuery] = useState('');

    const handleChange = (e) => {
        setQuery(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(query);
        }
    };

    return (
        <form className="search-input" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Search groceries..."
                value={query}
                onChange={handleChange}
                className="search-field"
            />
            <button type="submit" className="search-btn">
                Search
            </button>
        </form>
    );
}