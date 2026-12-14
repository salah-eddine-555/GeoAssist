import {useState} from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useAuth } from '../../hooks/useAuth.js'; 
import {fetchProcheInterventions, prendEnChargeIntervention} from '../../services/intervention.service.js';
import 'leaflet/dist/leaflet.css';
import './style/Technicien.css';



const technicienIcon = L.divIcon({
    className: '',
    html: `
        <div style="
            width: 20px;
            height: 20px;
            background-color: red;
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.5);
        "></div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13]
});



export default function TechnicienMap() {

    const { user, isLoading } = useAuth();
    const [loading, setLoading] = useState(false);
    const [interventions, setInterventions] = useState([]);
    const [rayon , setRayon] = useState(5);
    const [error, setError] = useState('');

    // console.log(user); 
    if (isLoading) {
        return <p>Chargement...</p>;
    }

    
    const coordinates = user?.localisation?.coordinates;

    if (!coordinates || coordinates.length !== 2) {
        return <p>Position du technicien indisponible.</p>;
    }
    const position = [coordinates[1], coordinates[0]];

    const handleSearch = async() => {
        try{
            setLoading(true);
            setError('');

            const data = await fetchProcheInterventions(rayon);
            // consolel.log(data);
            setInterventions(data);

        }catch(err){
            setError(err.response?.data?.message || 'Erreur lorsque la recherche des intervention proches que vous');
        } finally {
            setLoading(false)
        }
    }

    const handleTakeCharge = async(interventionId) => {
        try{    
            setLoading(true);
            setError('');
            
            const data = await prendEnChargeIntervention(interventionId, rayon);

            const updatedData = await fetchProcheInterventions(rayon);
            setInterventions(updatedData);

            console.log("data : ", data);   
        }catch(err){
            setError('Erreur lors de la prise en charge : ', err.message);

        }finally {
            setLoading(false);
        }
    }

    return (
        <div className="technicien-container">
                 <div className="technicien-header">

                    <div>
                        <h2>Interventions à proximité</h2>
                        <p>Recherchez les interventions proches de votre position.</p>
                    </div>
                    
                    <div className="technicien-search">
                    
                        <select
                            value={rayon}
                            onChange={(e) => setRayon(Number(e.target.value))}
                        >
                            <option value={1}>1 km</option>
                            <option value={5}>5 km</option>
                            <option value={10}>10 km</option>
                            <option value={20}>20 km</option>
                            <option value={30}>30 km</option>
                            <option value={50}>50 km</option>
                        </select>
                    
                        <button
                            type="button"
                            onClick={handleSearch}
                            disabled={loading}
                        >
                            {loading
                                ? 'Recherche en cours...'
                                : 'Rechercher les interventions'}
                        </button>
                            
                    </div>

            </div>
            {error && <p className="technicien-error">{error}</p>}
            <div className="technicien-map mt-5">
                <MapContainer
                    center={position}
                    zoom={13}
                    style={{ height: '500px', width: '90%' }}
                >

                    {interventions.map((intervention) => {
                        const coordinates = intervention.location?.coordinates;

                        if(!coordinates || coordinates.length !== 2){ return null; }

                        const positionIntervention = [coordinates[1], coordinates[0]];

                     return (
                         <Marker
                            key={intervention._id}
                            position={positionIntervention}
                        >
                            <Popup>
                                <h5>{intervention.titre}</h5>
                                <p>Site : {intervention.site}</p>
                                <p>Secteur : {intervention.secteur}</p>
                                <p>Distance : {intervention.distanceKm} km</p>
                                 <button
                                    onClick={() => handleTakeCharge(intervention._id)}
                                    disabled={loading}
                                >
                                    {loading ? 'Traitement...' : 'Prendre en charge'}
                                </button>
                            </Popup>
                        </Marker>
                     )
                    })}

                     

                    <TileLayer
                        attribution='&copy; OpenStreetMap contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <Marker
                        position={position}
                        icon={technicienIcon}
                    >
                        <Popup>
                            Votre position actuelle
                        </Popup>
                    </Marker>

                </MapContainer>

            </div>

        </div>
    );
}
