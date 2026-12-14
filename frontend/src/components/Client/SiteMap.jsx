import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMapEvents,
    GeoJSON
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import { useState, useEffect } from 'react';
import * as service from '../../services/site.service.js';

import { getAllSecteurs } from '../../services/secteur.service.js';
import ModalSite from './ModalSite.jsx';
import './style/SiteMap.css';

function MapEvent({ onPositionChange }) {

    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;

            onPositionChange([lat, lng]);
        }
    });
    
    return null;
}

export default function SiteMap() {

    const [position, setPosition] = useState(null);
    const [secteurs, setSecteurs] = useState([]);
    const [showModal, setShowModal] = useState(false);


    // console.log(position);
    useEffect(() => {

        const getSecteurs = async () => {
            try {
                const res = await getAllSecteurs();
                setSecteurs(res);

            } catch (err) {
                console.log(
                    'Erreur récupération secteurs',
                    err.message
                );
            }
        };

        getSecteurs();

    }, []);

    const geoJsonData = {
        type: 'FeatureCollection',
        features: secteurs.map((secteur) => ({
            type: 'Feature',
            properties: {
                code: secteur.code,
                label: secteur.label
            },
            geometry: secteur.zone
        }))
    };

    const handleCreateSite = async(data) => {
        console.log('Site à créer:', data);

        try{  
          const res = await service.createSite(data);

          console.log(res);
          
        }catch(err){console.log("erreur lorsque la creation d'u noveau site ", err.message)}
    };

    return (

        <div className="site-container">

            {/* Section Formulaire */}
            <div className="site-form">

                {!showModal && (
                    <button
                        className="btn btn-primary mb-3"
                        onClick={() => setShowModal(true)}
                    >
                        <i className="bi bi-plus-circle me-2"></i>
                        Ajouter un site
                    </button>
                )}

                {showModal && (
                    <ModalSite
                        position={position}
                        secteurs={secteurs}
                        onClose={() => setShowModal(false)}
                        onSubmit={handleCreateSite}
                    />
                )}

            </div>

            {/* Section Map */}
            <div className="site-map">

                <MapContainer
                    style={{
                        height: '600px',
                        width: '100%'
                    }}
                    center={[32.247338, -8.521769]}
                    zoom={13}
                    scrollWheelZoom={false}
                >

                    <TileLayer
                        attribution='&copy; OpenStreetMap contributors'
                        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <MapEvent
                        onPositionChange={setPosition}
                    />

                    {secteurs.length > 0 && (
                        <GeoJSON
                            data={geoJsonData}
                            style={() => ({
                                color: '#2563eb',
                                weight: 2,
                                fillColor: '#60a5fa',
                                fillOpacity: 0.2
                            })}
                            onEachFeature={(feature, layer) => {
                                layer.bindPopup(
                                    `<strong>${feature.properties.label}</strong>`
                                );
                                layer.on('click', (e) => {
                                  const {lat, lng} = e.latlng;

                                  console.log(lat, lng);

                                  setPosition([lat, lng])
                                })
                            }}
                        />
                    )}

                    {position && (
                        <Marker position={position}>
                            <Popup>
                                Position du nouveau site
                            </Popup>
                        </Marker>
                    )}

                </MapContainer>

            </div>

        </div>
    );
}
