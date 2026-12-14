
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



export const fetchProcheInterventions = async (rayon) => {

    const res = await api.get(API_ENDPOINTS.INTERVENTIONS.NEARBY, { params: { rayon }});

    console.log(res.data.data);

    return res.data.data;
}

export const prendEnChargeIntervention = async (interventionId, rayon) => {

        console.log(interventionId, rayon);

        const res = await api.patch(
        API_ENDPOINTS.INTERVENTIONS.TAKE_CHARGE(interventionId),
        { rayon }
    );
    console.log(res.data);

    return res.data;
}

export const getMyTechnicienInterventions = async () => {
    const res = await api.get(
        API_ENDPOINTS.INTERVENTIONS.GET_MY_TECHNICIEN_INTERVENTIONS
    );

    console.log(res.data.data);

    return res.data.data;
};