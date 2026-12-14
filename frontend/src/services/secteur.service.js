import api from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints.js';


export const getAllSecteurs = async() => {
    const res  = await api.get(API_ENDPOINTS.SECTEURS.GET_ALL);

    console.log(res.data.data);

    return res.data.data;

}