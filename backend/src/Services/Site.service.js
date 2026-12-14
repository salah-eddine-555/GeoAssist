import Site from '../Models/Site.js';
import Secteur from '../Models/Secteur.js';
import Intervention from '../Models/Intervention.js';
import booleanPointInPolygon from '@turf/boolean-point-in-polygon';



export const createSite = async(siteData, clientId) => {

    const secteur = await Secteur.findOne({
        _id: siteData.secteur,
        active: true
    })

    if(!secteur){
        const error = new Error("Secteur introuvable ou inactif ");
        error.statusCode = 400;
        throw error;
    }

    if (
        !siteData.localisation ||
        siteData.localisation.type !== 'Point' ||
        !Array.isArray(siteData.localisation.coordinates) ||
        siteData.localisation.coordinates.length !== 2
    ) {
        const error = new Error("Localisation invalide");
        error.statusCode = 400;
        throw error;
    }

    const point = {
        type:'Point',
        coordinates: siteData.localisation.coordinates
    };

    const isInside = booleanPointInPolygon(point, secteur.zone)

    if (!isInside) {
        const error = new Error(
            "Le site n'est pas inclus dans les secteurs définis."
        );
        error.statusCode = 400;
        throw error;
    }

    const newSite = await Site.create({
        name: siteData.name,
        address: siteData.address,
        secteur: secteur._id,
        localisation: siteData.localisation,
        client: clientId    
    })

    return newSite;
}

export const getMySites = async (clientId) => {
    const sites = await Site.find({
        client: clientId
    }).populate('secteur', 'code label');

    return sites;
};



export const updateSite = async (siteId, siteData, clientId) => {

   
    const site = await Site.findOne({
        _id: siteId,
        client: clientId
    });


    if (!site) {
        const error = new Error('Site introuvable');
        error.statusCode = 404;
        throw error;
    }

  
    const intervention = await Intervention.findOne({
        site: siteId
    }).select('_id');

    const hasIntervention = Boolean(intervention);

    if (hasIntervention) {

        if (
            siteData.secteur !== undefined ||
            siteData.localisation !== undefined
        ) {
            const error = new Error(
                'Le secteur et la localisation ne peuvent plus être modifiés après le premier signalement'
            );

            error.statusCode = 400;
            throw error;
        }

    } else {
        if (siteData.secteur !== undefined) {

            const secteur = await Secteur.findOne({
                _id: siteData.secteur,
                active: true
            });

            if (!secteur) {
                const error = new Error(
                    'Secteur introuvable ou inactif'
                );

                error.statusCode = 400;
                throw error;
            }

            site.secteur = secteur._id;
        }

        if (siteData.localisation !== undefined) {
            site.localisation = siteData.localisation;
        }
    }
    if (siteData.name !== undefined) {
        site.name = siteData.name;
    }

    if (siteData.address !== undefined) {
        site.address = siteData.address;
    }

    await site.save();

    return site;
};