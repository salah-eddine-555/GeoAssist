
import { useState, useEffect } from 'react';

import {
    getAllInterventions,
    createIntervention
} from '../../services/intervention.service.js';

import {getAllSites} from '../../services/site.service.js';

import ListeInterventions from './ListeInterventions.jsx';
import ModalIntervention from './ModalIntervention.jsx';

import './style/Intervention.css';

export default function Intervention() {

    const [interventions, setInterventions] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [sites, setSites] = useState([]);

    const fetchInterventions = async () => {
        try {
            const res = await getAllInterventions();
            setInterventions(res);

        } catch (err) {
            console.log(
                "Erreur récupération des interventions :",
                err.response?.data?.message || err.message
            );
        }
    };

    const fetchSites = async () => {
        // await getAllSites();
        setSites(await getAllSites());
    }

    useEffect(() => {
        fetchInterventions();
        fetchSites();
    }, []);

    // Créer une intervention
    const handleCreateIntervention = async (data) => {
        try {
            await createIntervention(data);

            // Actualiser la liste
            await fetchInterventions();

            // Fermer le modal
            setShowModal(false);

        } catch (err) {
            console.log(
                "Erreur création intervention :",
                err.response?.data?.message || err.message
            );
        }
    };

    return (
        <div className="intervention-container">

            <div className="intervention-header">
                <div>
                    <h2>Gestion des interventions</h2>
                    <p>Consultez et gérez vos interventions.</p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Nouvelle intervention
                </button>
            </div>

            <ListeInterventions
                interventions={interventions}
            />

            {showModal && (
                <ModalIntervention
                    onClose={() => setShowModal(false)}
                    onSubmit={handleCreateIntervention}
                    sites = {sites}
                />
            )}

        </div>
    );
}
