import { useEffect, useState } from 'react';
import { getMyTechnicienInterventions } from '../../services/intervention.service';
// import './style/Mission.css';

export default function Mission() {

    const [missions, setMissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMissions = async () => {
            try {
                const data = await getMyTechnicienInterventions();
                setMissions(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Erreur lors du chargement des missions'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchMissions();
    }, []);

    if (loading) {
        return <p>Chargement des missions...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <div className="missions-container">

            <h2>Mes missions</h2>

            {missions.length === 0 ? (
                <p>Aucune mission ne vous est affectée.</p>
            ) : (
                <div className="missions-list">

                    {missions.map((mission) => (

                        <div className="mission-card" key={mission._id}>

                            <h3>{mission.titre}</h3>

                            <p>{mission.description}</p>

                            <p>
                                <strong>Site :</strong>{' '}
                                {mission.site?.name}
                            </p>

                            <p>
                                <strong>Adresse :</strong>{' '}
                                {mission.site?.address}
                            </p>

                            <p>
                                <strong>Statut :</strong>{' '}
                                {mission.statut}
                            </p>

                            {mission.statut === 'affectee' && (
                                <button>
                                    Commencer la mission
                                </button>
                            )}

                            {mission.statut === 'en_cours' && (
                                <button>
                                    Terminer la mission
                                </button>
                            )}

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}