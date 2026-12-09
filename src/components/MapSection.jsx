import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default icon issue with webpack
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const MapSection = () => {
  const position = [8.5587452, 76.8779271]; // Gayatri Building, Technopark Phase 1, Thiruvananthapuram

  return (
    <section className="relative py-10 md:pt-8 md:pb-32 bg-black">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-red-900/70 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50"></div>
      <div className="container mx-auto px-4 relative z-10 mt-[-20px]">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
            Visit Us
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Find your next adventure with us. Visit our office at Gayatri Building,
            Technopark Campus Phase 1, Thiruvananthapuram.
          </p>
        </div>
        <div className="h-[500px] w-full max-w-5xl mx-auto rounded-2xl overflow-hidden border-4 border-gray-800 shadow-2xl">
          <MapContainer center={position} zoom={15} scrollWheelZoom={false} style={{ height: '100%', width: '100%', backgroundColor: '#1a1a1a' }}>
            <TileLayer
              attribution='Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Esri, DeLorme, NAVTEQ'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
            />
            <Marker position={position}>
              <Popup>
                <div className="text-center">
                  <strong>Explore Wings</strong><br />
                  Gayatri Building, 4th Floor<br />
                  Phase 1, Technopark Campus<br />
                  Thiruvananthapuram, Kerala 695581<br />
                  <br />
                  <a href="https://www.google.com/maps/dir/?api=1&destination=8.5587452,76.8779271" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-blue-500 hover:text-blue-600 underline">
                    Get Directions
                  </a>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  );
};

export default MapSection; 