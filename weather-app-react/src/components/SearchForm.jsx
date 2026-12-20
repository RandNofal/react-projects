function SearchForm({ handleSubmit, setCity,city, loading}) {
    return (
        <form onSubmit={handleSubmit} className="search-form">
            <input placeholder="Enter a city" className="search-input" onChange={(event) => {
                setCity(event.target.value);
            }} value={city}></input>
            <button disabled={loading} className="search-button">Search</button>
        </form>

    );
}
export default SearchForm;