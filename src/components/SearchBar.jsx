import React from 'react';

const SearchBar = ({ riotIdInput, setRiotIdInput, platform, setPlatform, loading, handleSearch, error }) => {
    return (
        <form onSubmit={handleSearch} className="search-form" aria-label="Buscar cuenta">
            <div className="search-group">
                <label className="search-label" htmlFor="riot-id-input">Riot ID</label>
                <input
                    id="riot-id-input"
                    type="text"
                    placeholder="Nombre #TAG"
                    value={riotIdInput}
                    onChange={(e) => setRiotIdInput(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="search-group">
                <label className="search-label" htmlFor="region-select">Región</label>
                <select
                    id="region-select"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="search-select"
                >
                    <option value="la1">LAN (LA1)</option>
                    <option value="la2">LAS (LA2)</option>
                    <option value="na1">NA (NA1)</option>
                    <option value="euw1">EUW</option>
                    <option value="br1">BR</option>
                </select>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="search-button"
                aria-label="Agregar cuenta"
            >
                {loading ? 'Buscando...' : 'Agregar Cuenta'}
            </button>

            {error && (
                <p className="error-text" role="alert" aria-live="polite">
                    {error}
                </p>
            )}
        </form>
    );
};

export default SearchBar;
