import api from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints.js';


export const getAllSites = async () => {
    const res = await api.get(API_ENDPOINTS.SITES.GET_ALL);

    console.log(res.data.data);

    return res.data.data;
};


export const createSite = async (siteData) => {
    const res = await api.post(
        API_ENDPOINTS.SITES.CREATE,
        siteData
    );

    console.log(res.data.data);

    return res.data.data;
};


export const updateSite = async (id, siteData) => {
    const res = await api.put(
        API_ENDPOINTS.SITES.UPDATE(id),
        siteData
    );

    console.log(res.data.data);

    return res.data.data;
};