
import { useNavigate } from 'react-router-dom';

export default function ListeInterventions({ interventions = [] }) {

    const navigate = useNavigate();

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
            label: statut || 'Statut inconnu',
            className: 'status-unknown'
        };
    };

    if (interventions.length === 0) {
        return (
            <div className="intervention-empty">
                <i className="bi bi-clipboard-x"></i>
                <h4>Aucune intervention</h4>
                <p>Vous n'avez pas encore créé d'intervention.</p>
            </div>
        );
    }

    return (
        <div className="intervention-list">

            {interventions.map((intervention) => {

                const statusInfo = getStatusInfo(intervention.statut);

                return (
                    <div
                        className={`intervention-card ${statusInfo.className}`}
                        key={intervention._id}
                        onClick={() => navigate(`/client/interventions/${intervention._id}`)}
                    >

                        <div className="intervention-card-header">

                            <h5>{intervention.titre}</h5>

                            <span className={`intervention-status ${statusInfo.className}`}>
                                {statusInfo.label}
                            </span>

                        </div>

                        <p className="intervention-description">
                            {intervention.description}
                        </p>

                        <div className="intervention-details">

                            <div>
                                <i className="bi bi-geo-alt"></i>
                                <span>
                                    Site : {intervention.site?.name || 'Non renseigné'}
                                </span>
                            </div>

                            <div>
                                <i className="bi bi-map"></i>
                                <span>
                                    Secteur : {intervention.secteur?.label || 'Non renseigné'}
                                </span>
                            </div>

                            <div>
                                <i className="bi bi-calendar3"></i>
                                <span>
                                    Créée le : {
                                        new Date(intervention.createdAt)
                                            .toLocaleDateString('fr-FR')
                                    }
                                </span>
                            </div>

                        </div>

                    </div>
                );
            })}

        </div>
    );
}
