
export const sidebarLinks = {
    client: [
        { label: 'Tableau de bord', path: '/client', icon: 'layout-dashboard' },
        { label: 'Ajouter un site', path: '/client/sites/create', icon: 'plus-circle' },
        { label: 'Carte des sites', path: '/client/map/sites', icon: 'map' },
        { label: 'Signaler une panne', path: '/client/interventions/create', icon: 'alert-circle' },
        { label: 'Mes interventions', path: '/client/interventions', icon: 'clipboard-list' },
        { label: 'Historique', path: '/client/historique', icon: 'history' },
        { label: 'Mon profil', path: '/client/profile', icon: 'user' }
    ],

    technicien: [
        { label: 'Tableau de bord', path: '/technicien', icon: 'layout-dashboard' },
        { label: 'Ma disponibilité', path: '/technicien/disponibilite', icon: 'toggle-right' },
        { label: 'Ma position', path: '/technicien/position', icon: 'map-pin' },
        { label: 'Carte', path: '/technicien/map', icon: 'map' },
        { label: 'Interventions proches', path: '/technicien/interventions/proches', icon: 'navigation' },
        { label: 'Mes missions', path: '/technicien/interventions', icon: 'clipboard-list' },
        { label: 'Mission en cours', path: '/technicien/interventions/active', icon: 'activity' },
        { label: 'Historique', path: '/technicien/historique', icon: 'history' },
        { label: 'Mon profil', path: '/technicien/profile', icon: 'user' }
    ]
};
