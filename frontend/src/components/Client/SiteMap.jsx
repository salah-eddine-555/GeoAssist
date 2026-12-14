import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMapEvents,
    GeoJSON
} from 'react-leaflet';
import siteIcon from '../../assets/icons/SiteMarker.js';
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
    const [sites, setSites] = useState([]);
    const [selectedSite, setSelectedSite] = useState(null);


    const handleSelectSite = (site) => {
        setSelectedSite(site);

        const coordinates  =  site.localisation.coordinates;
        setPosition([coordinates[1], coordinates[0]]);

        setShowModal(true);
    }



    const fetchSites = async () => {
    try {
        const res = await service.getAllSites();

        setSites(res);

    } catch (err) {
        console.log(
            "Erreur récupération des sites:",
            err.message
        );
    }
};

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
        fetchSites();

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
        try{  
          await service.createSite(data);
         setShowModal(false)
          
        }catch(err){console.log("erreur lorsque la creation d'u noveau site ", err.message)}
    };

    const handleUpdateSite = async(data) => {
        try{
            await service.updateSite(selectedSite._id, data);
            
            await fetchSites();
            setShowModal(false);
            setSelectedSite(null);
            setPosition(null);

        }catch(err){
            console.log("Errure lorsque la modification d'un site ", err.response?.data?.message)
        }
    }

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
                        initialData={selectedSite}
                        onClose={() => setShowModal(false)}
                        onSubmit={selectedSite ? handleUpdateSite : handleCreateSite}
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
                    /** ic on afficher les position si existe */
                    {sites.map((site) => {
                        const coordinates = site.localisation.coordinates;

                        const sitePosition = [coordinates[1], coordinates[0]]

                        return (
                            <Marker
                                key={site._id}
                                position={sitePosition}
                                icon={siteIcon}
                            >
                                 <Popup>
                                    <strong>{site.name}</strong>
                                    <br />
                                    Adresse : {site.address}

                                     <button
                                         onClick={() => handleSelectSite(site)}
                                    >
                                         Modifier
                                    </button>
                                </Popup>
                            </Marker>
                        )
                    })}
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
