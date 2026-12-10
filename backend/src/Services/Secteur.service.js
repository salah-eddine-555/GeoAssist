import Secteur from '../Models/Secteur.js';


export const getAllSecteurs = async(active) => {

    const filter = {};
    if(active !== undefined){
        filter.active = active;
    }
    const secteurs = await Secteur.find(filter);

    return secteurs;
} 