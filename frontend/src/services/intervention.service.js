
import api from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints.js';

export const getAllInterventions = async () => {
    const res = await api.get(
        API_ENDPOINTS.INTERVENTIONS.GET_ALL
    );

    console.log(res.data.data);

    return res.data.data;
};



export const createIntervention = async (interventionData) => {
    const res = await api.post(
        API_ENDPOINTS.INTERVENTIONS.CREATE,
        interventionData
    );

    console.log(res.data.data);

    return res.data.data;
};


export const getInterventionById = async (id) => {
    const res = await api.get(
        API_ENDPOINTS.INTERVENTIONS.GET_BY_ID(id)
    );

    console.log(res.data.data);

    return res.data.data;
};
