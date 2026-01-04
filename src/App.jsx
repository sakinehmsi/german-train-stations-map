import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

// Fix for default Leaflet icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function App() {
  const [stations, setStations] = useState([]);
  const [filteredStations, setFilteredStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStation, setSelectedStation] = useState(null);
  const [mapCenter, setMapCenter] = useState([51.1657, 10.4515]); // Germany center
  const [mapZoom, setMapZoom] = useState(6);

  // Custom marker icon
  const stationIcon = new Icon({
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });

  const selectedIcon = new Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });

  useEffect(() => {
    fetchStations();
  }, []);

  useEffect(() => {
    if (selectedCity) {
      const filtered = stations.filter(station => 
        station.city.toLowerCase().includes(selectedCity.toLowerCase())
      );
      setFilteredStations(filtered);
    } else {
      setFilteredStations(stations);
    }
  }, [selectedCity, stations]);

  const fetchStations = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw/train-stations.json');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setStations(data);
      setFilteredStations(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching stations:', err);
      setError('Failed to load station data. Please try again later.');
      // Fallback to provided data
      const fallbackData = [
        { "id": 1, "name": "Berlin Hbf", "city": "Berlin", "lat": 52.5251, "lng": 13.3694 },
        { "id": 2, "name": "Berlin Ostbahnhof", "city": "Berlin", "lat": 52.5108, "lng": 13.4348 },
        { "id": 3, "name": "Berlin Südkreuz", "city": "Berlin", "lat": 52.475, "lng": 13.365 },
        { "id": 4, "name": "Hamburg Hbf", "city": "Hamburg", "lat": 53.553, "lng": 10.0067 },
        { "id": 5, "name": "Hamburg Altona", "city": "Hamburg", "lat": 53.5526, "lng": 9.935 },
        { "id": 6, "name": "Hamburg Dammtor", "city": "Hamburg", "lat": 53.5603, "lng": 9.9886 },
        { "id": 7, "name": "Munich Hbf", "city": "Munich", "lat": 48.1402, "lng": 11.5586 },
        { "id": 8, "name": "Munich Ost", "city": "Munich", "lat": 48.1277, "lng": 11.6034 },
        { "id": 9, "name": "Munich Pasing", "city": "Munich", "lat": 48.1499, "lng": 11.4616 },
        { "id": 10, "name": "Frankfurt Hbf", "city": "Frankfurt", "lat": 50.1072, "lng": 8.6638 },
        { "id": 11, "name": "Frankfurt Süd", "city": "Frankfurt", "lat": 50.0995, "lng": 8.685 },
        { "id": 12, "name": "Frankfurt Flughafen", "city": "Frankfurt", "lat": 50.051, "lng": 8.5694 },
        { "id": 13, "name": "Cologne Hbf", "city": "Cologne", "lat": 50.9423, "lng": 6.9583 },
        { "id": 14, "name": "Cologne Messe/Deutz", "city": "Cologne", "lat": 50.9406, "lng": 6.9749 },
        { "id": 15, "name": "Cologne Ehrenfeld", "city": "Cologne", "lat": 50.9517, "lng": 6.9114 },
        { "id": 16, "name": "Stuttgart Hbf", "city": "Stuttgart", "lat": 48.783, "lng": 9.1829 },
        { "id": 17, "name": "Stuttgart Bad Cannstatt", "city": "Stuttgart", "lat": 48.8031, "lng": 9.2247 },
        { "id": 18, "name": "Stuttgart Vaihingen", "city": "Stuttgart", "lat": 48.7284, "lng": 9.1098 },
        { "id": 19, "name": "Düsseldorf Hbf", "city": "Düsseldorf", "lat": 51.2203, "lng": 6.7946 },
        { "id": 20, "name": "Düsseldorf Airport", "city": "Düsseldorf", "lat": 51.2895, "lng": 6.7668 },
        { "id": 21, "name": "Düsseldorf Bilk", "city": "Düsseldorf", "lat": 51.2027, "lng": 6.7766 },
        { "id": 22, "name": "Leipzig Hbf", "city": "Leipzig", "lat": 51.3457, "lng": 12.3817 },
        { "id": 23, "name": "Leipzig Messe", "city": "Leipzig", "lat": 51.3965, "lng": 12.3889 },
        { "id": 24, "name": "Leipzig-Connewitz", "city": "Leipzig", "lat": 51.3154, "lng": 12.3735 },
        { "id": 25, "name": "Dresden Hbf", "city": "Dresden", "lat": 51.0404, "lng": 13.7326 },
        { "id": 26, "name": "Dresden Neustadt", "city": "Dresden", "lat": 51.0669, "lng": 13.7404 },
        { "id": 27, "name": "Dresden Mitte", "city": "Dresden", "lat": 51.0555, "lng": 13.7113 },
        { "id": 28, "name": "Nuremberg Hbf", "city": "Nuremberg", "lat": 49.4458, "lng": 11.0822 },
        { "id": 29, "name": "Nuremberg Nordost", "city": "Nuremberg", "lat": 49.4735, "lng": 11.1044 },
        { "id": 30, "name": "Nuremberg Steinbühl", "city": "Nuremberg", "lat": 49.4382, "lng": 11.0654 }
      ];
      setStations(fallbackData);
      setFilteredStations(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  const handleStationClick = (station) => {
    setSelectedStation(station);
    setMapCenter([station.lat, station.lng]);
    setMapZoom(12);
  };

  const handleCityFilterChange = (e) => {
    setSelectedCity(e.target.value);
    setSelectedStation(null);
  };

  const clearFilter = () => {
    setSelectedCity('');
    setSelectedStation(null);
    setMapCenter([51.1657, 10.4515]);
    setMapZoom(6);
  };

  const uniqueCities = [...new Set(stations.map(station => station.city))].sort();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading train stations...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🚆 German Train Stations Map</h1>
        <p>Visualizing train stations across Germany</p>
      </header>

      <main className="main-content">
        <div className="sidebar">
          <div className="filter-section">
            <h2>Filter Stations</h2>
            <div className="filter-controls">
              <input
                type="text"
                placeholder="Search by city..."
                value={selectedCity}
                onChange={handleCityFilterChange}
                list="cities"
                className="city-input"
              />
              <datalist id="cities">
                {uniqueCities.map(city => (
                  <option key={city} value={city} />
                ))}
              </datalist>
              <button onClick={clearFilter} className="clear-btn">
                Clear Filter
              </button>
            </div>
            <p className="filter-info">
              Showing {filteredStations.length} of {stations.length} stations
              {selectedCity && ` in "${selectedCity}"`}
            </p>
          </div>

          <div className="stations-list">
            <h2>Stations List</h2>
            {error && (
              <div className="error-message">
                ⚠️ {error} Using fallback data.
              </div>
            )}
            <div className="list-container">
              {filteredStations.length === 0 ? (
                <p className="no-results">No stations found for "{selectedCity}"</p>
              ) : (
                filteredStations.map(station => (
                  <div
                    key={station.id}
                    className={`station-item ${selectedStation?.id === station.id ? 'selected' : ''}`}
                    onClick={() => handleStationClick(station)}
                  >
                    <div className="station-info">
                      <h3>{station.name}</h3>
                      <p className="city">{station.city}</p>
                    </div>
                    <div className="station-coordinates">
                      <span>📍 {station.lat.toFixed(4)}, {station.lng.toFixed(4)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="map-container">
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            className="map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredStations.map(station => (
              <Marker
                key={station.id}
                position={[station.lat, station.lng]}
                icon={selectedStation?.id === station.id ? selectedIcon : stationIcon}
                eventHandlers={{
                  click: () => handleStationClick(station),
                }}
              >
                <Popup>
                  <div className="popup-content">
                    <h3>{station.name}</h3>
                    <p><strong>City:</strong> {station.city}</p>
                    <p><strong>Coordinates:</strong> {station.lat.toFixed(4)}, {station.lng.toFixed(4)}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
          
          {selectedStation && (
            <div className="selected-station-info">
              <h3>📍 {selectedStation.name}</h3>
              <p>City: {selectedStation.city}</p>
              <p>Coordinates: {selectedStation.lat.toFixed(4)}, {selectedStation.lng.toFixed(4)}</p>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>PANTOhealth Assignment • German Train Stations Visualization</p>
        <p>Data source: Provided API | Built with React & Leaflet</p>
      </footer>
    </div>
  );
}

export default App;