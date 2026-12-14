

export const   fields = [
        {
            name: 'name',
            label: 'Nom du site',
            type: 'text',
            placeholder: 'Entrer le nom du site',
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
                required: 'L’adresse est obligatoire'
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
        }
    ];
