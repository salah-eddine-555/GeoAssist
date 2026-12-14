
import FormDynamique from '../../Forms/FormDynamique.jsx';

import './style/ModalIntervention.css';

export default function ModalIntervention({
    sites = [],
    onSubmit,
    onClose
}) {

    const fields = [
        {
            name: 'titre',
            label: "Titre de l'intervention",
            type: 'text',
            placeholder: 'Ex : Problème électrique',
            validation: {
                required: 'Le titre est obligatoire'
            }
        },
        {
            name: 'description',
            label: 'Description',
            type: 'textarea',
            placeholder: 'Décrivez le problème rencontré...',
            validation: {
                required: 'La description est obligatoire',
                minLength: {
                    value: 1,
                    message: 'La description est obligatoire'
                }
            }
        },
        {
            name: 'site',
            label: 'Site concerné',
            type: 'select',
            placeholder: 'Sélectionner un site',
            options: sites.map(site => ({
                value: site._id,
                label: site.name
            })),
            validation: {
                required: 'Veuillez sélectionner un site'
            }
        }
    ];


    const handleSubmit = (data) => {

        const selectedSite = sites.find(
            site => site._id === data.site
        );

        if (!selectedSite) {
            console.log("Site introuvable");
            return;
        }

        const interventionData = {
            titre: data.titre,
            description: data.description,
            site: selectedSite._id,

            secteur: selectedSite.secteur?._id
                || selectedSite.secteur,

            location: {
                type: 'Point',
                coordinates: selectedSite.localisation.coordinates
            }
        };

        onSubmit(interventionData);
    };

    return (
        <div className="intervention-modal-overlay">

            <div className="intervention-modal-content">

                <div className="intervention-modal-header">

                    <div>
                        <h4>Nouvelle intervention</h4>
                        <p>Renseignez les informations nécessaires.</p>
                    </div>

                    <button
                        type="button"
                        className="intervention-modal-close"
                        onClick={onClose}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>
                <div className="intervention-modal-body">

                    <FormDynamique
                        fields={fields}
                        onSubmit={handleSubmit}
                        submitLabel="Créer l'intervention"
                    />

                    <button
                        type="button"
                        className="btn btn-secondary mt-2"
                        onClick={onClose}
                    >
                        Annuler
                    </button>
                </div>
            </div>
        </div>
    );
}
