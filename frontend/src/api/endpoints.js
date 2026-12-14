// const API_BASE_URL = import.meta.env.VITE_API_URL;

export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/api/login',
        LOGOUT: "/api/logout",
        ME: "/api/me",
        POSITION: "/api/me/position"
    },

    SECTEURS: {
        GET_ALL: "/api/secteurs",
    },

    SITES: {
        GET_ALL: "/api/sites",
        CREATE: "/api/sites",
        UPDATE: (id) => `/api/sites/${id}`,
    },

    INTERVENTIONS: {
        GET_ALL: "/api/interventions",
        CREATE: "/api/interventions",
        GET_BY_ID: (id) => `/api/interventions/${id}`,
        NEARBY: "/api/nearby",
        TAKE_CHARGE: (id) => `/api/${id}/prendre-en-charge`,
        
        GET_MY_TECHNICIEN_INTERVENTIONS: "/api/technicien/interventions",
    },
};