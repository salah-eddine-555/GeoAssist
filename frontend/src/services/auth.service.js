import api from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints.js';


export const login = async(data) => {
    // console.log(API_ENDPOINTS.AUTH.LOGIN);

          const res = await api.post(API_ENDPOINTS.AUTH.LOGIN, data);
        //   console.log('response login', res.data.user);
          return res.data.user;

}

export const logout = async() => {
    return await (api.post(API_ENDPOINTS.AUTH.LOGIN)).data;
}

export const getMe = async(id) => {
    const res = await api.get(API_ENDPOINTS.AUTH.ME);
  
    return res.data;
}

export const updatePositionTech = async(data) => {
    console.log('localtions',   data); 
    const res = await api.patch(API_ENDPOINTS.AUTH.POSITION, data);

    return res.data;
}