
import * as service from '../Services/Intervention.service.js';


export const createIntervention = async(req, res, next) => {

    try{
        const clientId = req.user.userId;

        const intervention = await service.createIntervention(req.body, clientId);

        return res.status(201).json({
            success: true,
            message: 'Intervention cree avec succes',
            data: intervention
        })
    }catch(err){
        next(err)
    }
}

export const getInterventions = async(req, res, next) => {
    try{
        const userId = req.user.userId;
        const role = req.user.role;

        const filters = {
            secteur: req.query.secteur,
            statut: req.query.statut
        };

        const interventions = await service.getInterventions(userId, role, filters);

        return res.status(200).json({
            success: true,
            message: 'Intervention recuperees avec succes',
            data: interventions
        })
    }catch(err){
        next(err)
    }
}



export const getInterventionById = async (req, res, next) => {
    try {
        const { id } = req.params;
        console.log(id);
        const userId = req.user.userId;
        const role = req.user.role;

        const intervention = await service.getInterventionById(
            id,
            userId,
            role
        );
        return res.status(200).json({
            success: true,
            message: 'Intervention récupérée avec succès',
            data: intervention
        });

    } catch (error) {
        next(error);
    }
};



export const getNearbyInterventions = async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const { rayon } = req.query;
        const interventions = await service.getNearbyInterventions(
            userId,
            rayon
        );

        return res.status(200).json({
            success: true,
            message: 'Interventions proches récupérées avec succès',
            data: interventions
        });

    } catch (err) {
        next(err);
    }
};


 
export const prendreEnCharge = async(req, res, next) => {

    try{
        const { interventionId} = req.params;
        const {rayon} = req.body;
        const userId = req.user.userId

        console.log('Rayon et intervention id ',  rayon, interventionId); 

        const   intervention = await service.prendreEnCharge(interventionId, userId, rayon);

        return res.status(201).json({
            success: true,
            message: 'Intervention prise en charge avec succes',
            data: intervention
        })
    }catch(err){ next(err)}
}

export const getMyTechnicienInterventions = async(req, res, next) => {
    try{
        const userId = req.user.userId;

        const missions = await service.getTechnicienInterventions(userId)

        return res.status(200).json({
            success: true,
            message: 'les mission sont recupere',
            data: missions
        })
    }catch(err){ next(err)}
}