
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import { getInterventionById } from '../../services/intervention.service.js';

import './style/DetailIntervention.css';

export default function DetailIntervention() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [intervention, setIntervention] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Récupérer les détails de l'intervention
    useEffect(() => {

        const fetchIntervention = async () => {
            try {
                setLoading(true);

                const res = await getInterventionById(id);

                setIntervention(res);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Erreur lors de la récupération de l'intervention"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchIntervention();

    }, [id]);


    // Traduction des statuts
    const getStatusInfo = (statut) => {

        const statuses = {
            a_prendre_en_charge: {
                label: 'À prendre en charge',
                className: 'status-pending'
            },
            affectee: {
                label: 'Affectée',
                className: 'status-assigned'
            },
            en_cours: {
                label: 'En cours',
                className: 'status-progress'
            },
            terminee: {
                label: 'Terminée',
                className: 'status-completed'
            }
        };

        return statuses[statut] || {
            label: statut || 'Inconnu',
            className: 'status-unknown'
        };
    };


    // Chargement
    if (loading) {
        return (
            <div className="detail-loading">
                <div className="spinner-border text-primary"></div>
                <p>Chargement des détails...</p>
            </div>
        );
    }


    // Erreur
    if (error) {
        return (
            <div className="detail-error">
                <i className="bi bi-exclamation-circle"></i>
                <p>{error}</p>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate('/client/interventions')}
                >
                    Retour aux interventions
                </button>
            </div>
        );
    }


    if (!intervention) {
        return <p>Aucune intervention trouvée.</p>;
    }

    const statusInfo = getStatusInfo(intervention.statut);

    return (
        <div className="detail-intervention-container">

            {/* En-tête */}
            <div className="detail-page-header">

                <button
                    className="detail-back-btn"
                    onClick={() => navigate('/client/interventions')}
                >
                    <i className="bi bi-arrow-left"></i>
                    Retour
                </button>

                <span className={`intervention-status ${statusInfo.className}`}>
                    {statusInfo.label}
                </span>

            </div>


            {/* Informations principales */}
            <div className="detail-main-card">

                <div className="detail-title-section">
                    <div className="detail-icon">
                        <i className="bi bi-tools"></i>
                    </div>

                    <div>
                        <h2>{intervention.titre}</h2>
                        <p>
                            Créée le {
                                new Date(intervention.createdAt)
                                    .toLocaleDateString('fr-FR')
                            }
                        </p>
                    </div>
                </div>

                <div className="detail-description-section">
                    <h5>Description</h5>
                    <p>{intervention.description}</p>
                </div>

            </div>


            {/* Informations complémentaires */}
            <div className="detail-info-card">

                <h4>
                    <i className="bi bi-info-circle me-2"></i>
                    Informations générales
                </h4>

                <div className="detail-info-grid">

                    <div className="detail-info-item">
                        <i className="bi bi-geo-alt"></i>
                        <div>
                            <span>Site concerné</span>
                            <strong>
                                {intervention.site?.name || 'Non renseigné'}
                            </strong>
                        </div>
                    </div>

                    <div className="detail-info-item">
                        <i className="bi bi-map"></i>
                        <div>
                            <span>Secteur</span>
                            <strong>
                                {intervention.secteur?.label || 'Non renseigné'}
                            </strong>
                        </div>
                    </div>

                    <div className="detail-info-item">
                        <i className="bi bi-person"></i>
                        <div>
                            <span>Technicien</span>
                            <strong>
                                {intervention.technicien?.firstname || 'Non affecté'}
                            </strong>
                        </div>
                    </div>

                    <div className="detail-info-item">
                        <i className="bi bi-calendar3"></i>
                        <div>
                            <span>Date de création</span>
                            <strong>
                                {new Date(intervention.createdAt)
                                    .toLocaleString('fr-FR')}
                            </strong>
                        </div>
                    </div>

                    <div className="detail-info-item">
                        <i className="bi bi-calendar-check"></i>
                        <div>
                            <span>Date de clôture</span>
                            <strong>
                                {intervention.dateCloture
                                    ? new Date(intervention.dateCloture)
                                        .toLocaleString('fr-FR')
                                    : 'Non clôturée'}
                            </strong>
                        </div>
                    </div>

                </div>

            </div>


            {/* Historique */}
            <div className="detail-info-card">

                <h4>
                    <i className="bi bi-clock-history me-2"></i>
                    Historique de l'intervention
                </h4>

                {intervention.historique?.length > 0 ? (

                    <div className="detail-history">

                        {intervention.historique.map((item) => {

                            const historyStatus = getStatusInfo(item.statut);

                            return (
                                <div className="detail-history-item" key={item._id}>

                                    <div className="history-indicator"></div>

                                    <div className="history-content">

                                        <span className={`intervention-status ${historyStatus.className}`}>
                                            {historyStatus.label}
                                        </span>

                                        <p>
                                            {new Date(item.date)
                                                .toLocaleString('fr-FR')}
                                        </p>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                ) : (
                    <p className="detail-empty">Aucun historique disponible.</p>
                )}

            </div>


            {/* Notes */}
            <div className="detail-info-card">

                <h4>
                    <i className="bi bi-chat-left-text me-2"></i>
                    Notes
                </h4>

                {intervention.notes?.length > 0 ? (

                    intervention.notes.map((note) => (

                        <div className="detail-note" key={note._id}>
                            <p>{note.texte}</p>

                            <small>
                                {new Date(note.date)
                                    .toLocaleString('fr-FR')}
                            </small>
                        </div>

                    ))

                ) : (
                    <p className="detail-empty">Aucune note disponible.</p>
                )}

            </div>

        </div>
    );
}
