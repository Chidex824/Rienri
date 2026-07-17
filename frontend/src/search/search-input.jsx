import React, { useState } from 'react';
import { handlesearch } from '../components/Header';
import api from '../api/axios';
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
                placeholder="Search for products..."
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