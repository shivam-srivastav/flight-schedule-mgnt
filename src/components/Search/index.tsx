import {  useState } from 'react';
import './search.style.css';
import { setFilteredFlightData } from '../../Reducers/flightReducer';
import { useAppDispatch } from '../../hooks/reduxHooks';
const Search = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const dispatch = useAppDispatch();
    const handleSearch = () => {
        // Implement search functionality here
        console.log("Search button clicked", searchTerm);
        dispatch(setFilteredFlightData({
            searchTerm: searchTerm,
            mode: 'SEARCH'
        })); // Dispatch the search results to the Redux store

    }
    return (
        <div className="search-container">
            <input 
                type="text" 
                placeholder="Search by flight number, origin, or destination..." 
                className="search-input" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-button" onClick={() => handleSearch()}>
                Search
            </button>
        </div>
    );
};

export default Search;