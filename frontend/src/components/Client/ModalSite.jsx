
import FormDynamique from '../../Forms/FormDynamique.jsx';
import './style/ModalSite.css';

export default function ModalSite({
    position,
    secteurs,
    onSubmit,
    onClose
}) {

    const fields = [
        {
            name: 'name',
            label: 'Nom du site',
            type: 'text',
            placeholder: 'Ex : Site industriel de Youssoufia',
            validation: {
                required: 'Le nom du site est obligatoire'
            }
        },
        {
            name: 'address',
            label: 'Adresse',
            type: 'text',
            placeholder: 'Entrer l’adresse du site',
            validation: {
                required: 'L’adresse du site est obligatoire'
            }
        },
        {
            name: 'secteur',
            label: 'Secteur',
            type: 'select',
            placeholder: 'Sélectionner un secteur',
            options: secteurs.map(secteur => ({
                value: secteur._id,
                label: secteur.label
            })),
            validation: {
                required: 'Veuillez sélectionner un secteur'
            }
        },
        {
            name: 'latitude',
            label: 'Latitude',
            type: 'number',
            placeholder: 'Latitude',
            readOnly: true
        },
        {
            name: 'longitude',
            label: 'Longitude',
            type: 'number',
            placeholder: 'Longitude',
            readOnly: true
        }
    ];

    const handleSubmit = (data) => {
        const siteData = {
            name: data.name,
            address: data.address,
            secteur: data.secteur,
            localisation: {
                type: 'Point',
                coordinates: [position[1], position[0]]
            }
        };

        onSubmit(siteData);
    };


    return (
        <div className="site-modal-overlay">

            <div className="site-modal-content">

                {/* Header */}
                <div className="site-modal-header">

                    <div className="site-modal-title">
                        <div className="site-modal-icon">
                            <i className="bi bi-geo-alt-fill"></i>
                        </div>

                        <div>
                            <h4>Ajouter un nouveau site</h4>
                            <p>Renseignez les informations du site</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="site-modal-close"
                        onClick={onClose}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>

                </div>

                {/* Body */}
                <div className="site-modal-body">

                    <div className="site-form-info">
                        <i className="bi bi-info-circle"></i>
                        Les champs marqués sont obligatoires.
                    </div>

                    <FormDynamique
                        fields={fields}
                        onSubmit={handleSubmit}
                        position={position}
                        submitLabel="Créer le site"
                    />

                    <div className="site-modal-footer">
                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={onClose}
                        >
                            Annuler
                        </button>
                    </div>

                </div>

            </div>

        </div>
    );
}
