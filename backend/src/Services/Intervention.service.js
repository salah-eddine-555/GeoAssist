import mongoose from 'mongoose';
import Intervention from '../Models/Intervention.js';
import Site from '../Models/Site.js';
import Secteur from '../Models/Secteur.js';
import User from '../Models/User.js';

export const createIntervention = async (data, clientId) => {

    const { titre, description, site: siteId } = data;

    const site = await Site.findOne({
        _id: siteId,
        client: clientId
    });

    if (!site) {
        const error = new Error('Site introuvable ou inaccessible');
        error.statusCode = 404;
        throw error;
    }

    const secteur = await Secteur.findOne({
        _id: site.secteur,
        active: true
    });

    if (!secteur) {
        const error = new Error('Ce secteur est inactif');
        error.statusCode = 400;
        throw error;
    }


    const intervention = await Intervention.create({
        titre,
        description,
        client: clientId,
        site: site._id,
        secteur: site.secteur,
        location: site.localisation,
        statut: 'a_prendre_en_charge',
        historique: [
            {
                statut: 'a_prendre_en_charge',
                acteur: clientId,
                date: new Date()
            }
        ]
    });

    return intervention;
};

export const getInterventions = async (userId, role, filters) => {
    
    const query = {}
    if(role === 'client'){
        query.client = userId;
    }else if(role === 'technicien'){
        query.technicien = userId;
    }else{
        const error = new Error('Accès non autorisé');
        error.statusCode = 403;
        throw error;
    }

    if(filters.secteur){
        query.secteur = filters.secteur
    }
    if (filters.statut) {
        query.statut = filters.statut;
    }

    const interventions = await Intervention.find(query)
            .populate('site', 'name address')
            .populate('secteur', 'label')
            .populate('technicien', 'firstname lastname');
    
    return interventions;
}


export const getInterventionById = async (id, userId, role) => {

    const intervention = await Intervention.findById(id);

    if (!intervention) {
        const error = new Error('Intervention introuvable');
        error.statusCode = 404;
        throw error;
    }


    if (role === 'client') {
        if (String(intervention.client) !== String(userId)) {
            const error = new Error('Vous n’êtes pas autorisé à consulter cette intervention');
            error.statusCode = 403;
            throw error;
        }

    } else if (role === 'technicien') {

        if (String(intervention.technicien) !== String(userId)) {
            const error = new Error('Vous n’êtes pas autorisé à consulter cette intervention');
            error.statusCode = 403;
            throw error;
        }

    } else {
        const error = new Error('Accès non autorisé');
        error.statusCode = 403;
        throw error;
    }


    await intervention.populate([
        { path: 'site', select: 'name address'},
        { path: 'secteur', select: 'label' },
        { path: 'client', select: 'firstname lastname' },
        { path: 'technicien', select: 'firstname lastname' },
        { path: 'notes.auteur', select: 'firstname lastname' },
        { path: 'historique.acteur', select: 'firstname lastname' }
    ]);


    return intervention;
};


export const getNearbyInterventions  = async (userId, rayon) => {

    const technicien = await User.findById(userId);

    if(!technicien || technicien.role !== 'technicien'){
        const error = new Error("Technicien introuvable");
        error.statusCode = 404;
        throw error;
    }

    if(technicien.disponibilitie !== true){
        const error = new Error("Vous deuvez etre disponible pour recherche des interventions proche ")
        error.statusCode = 403;
        throw error;
    }
    if(!technicien.localisation){
        const error = new Error("Vueillez enregistere votre position")
        error.statusCode = 400; throw error;
    }

    const distance = Number(rayon);

    if(!Number.isFinite(distance) || distance < 0.1  || distance > 50){
        const error = new Error("le rayon doit etre compris entre 0.1 et 50 knm");
        error.statusCode = 400;
        throw error;
    }

    const missionActive = await Intervention.findOne({
        technicien: userId,
        statut: { $in: ['affectee', 'en_cours']}
    });
    if (missionActive) {
        const error = new Error('Vous avez déjà une mission active');
        error.statusCode = 403;
        throw error;
    }

    const interventions = await Intervention.aggregate([
        {
            $geoNear: {
                near: technicien.localisation,
                key: 'location',
                distanceField: 'distanceMetres',
                maxDistance: distance * 1000 ,
                spherical: true,
                query: { statut: 'a_prendre_en_charge'}
            }
        },
        {
            $lookup: {
                from: Site.collection.name,
                localField: 'site',
                foreignField: '_id',
                as: 'site'
            }
        },
        {
            $unwind: '$site'
        },
        {
            $lookup: {
                from: Secteur.collection.name,
                localField: 'secteur',
                foreignField: '_id',
                as: 'secteur'
            }
        },
        {
            $unwind: '$secteur'
        },
        {
            $project: {
                _id: 1, 
                titre: 1,
                site: '$site.name',
                location: 1,
                secteur: '$secteur.label',
                distanceKm: {
                    $round: [{ $divide: ['$distanceMetres', 1000]}, 2]
                }
            }
        },
        {
            $limit: 5
        }
    ]);

    return interventions;
}



export const prendreEnCharge = async (interventionId, userId, rayon) => {

    const distance = Number(rayon);

    if (!mongoose.isValidObjectId(interventionId)) {
        const error = new Error('Identifiant intervention invalide');
        error.statusCode = 400;
        throw error;
    }

    if (!Number.isFinite(distance) || distance < 0.1 || distance > 50) {
        const error = new Error('Le rayon doit être entre 0.1 et 50 km');
        error.statusCode = 400;
        throw error;
    }

    const session = await mongoose.startSession();

    try {
        let interventionAffectee;

        await session.withTransaction(async () => {

            const technicien = await User.findById(userId).session(session);

            if (!technicien || technicien.role !== 'technicien') {
                const error = new Error('Technicien introuvable ou accès refusé');
                error.statusCode = 403;
                throw error;
            }

            if (technicien.disponibilitie !== true || !technicien.localisation) {
                const error = new Error(
                    'Technicien indisponible ou localisation manquante'
                );
                error.statusCode = 409;
                throw error;
            }

           
            const missionActive = await Intervention.findOne({
                technicien: userId,
                statut: { $in: ['affectee', 'en_cours'] }
            }).session(session);

            if (missionActive || technicien.interventionActive) {
                const error = new Error('Vous avez déjà une mission active');
                error.statusCode = 409;
                throw error;
            }

            // 3. Verfie l'aproximit de l'intervention 
            const interventionsProches = await Intervention.aggregate([
                {
                    $geoNear: {
                        near: technicien.localisation,
                        key: 'location',
                        distanceField: 'distanceMetres',
                        maxDistance: distance * 1000,
                        spherical: true,
                        query: {
                            _id: new mongoose.Types.ObjectId(interventionId),
                            statut: 'a_prendre_en_charge',
                            technicien: null
                        }
                    }
                },
                { $limit: 1 }
            ]).session(session);

            if (interventionsProches.length === 0) {
                const error = new Error(
                    'Intervention indisponible ou hors de votre rayon'
                );
                error.statusCode = 409;
                throw error;
            }

            // 4. Réserver le technicien
            const technicienReserve = await User.findOneAndUpdate(
                {
                    _id: userId,
                    role: 'technicien',
                    disponibilitie: true,
                    interventionActive: null
                },
                {
                    $set: {
                        interventionActive: interventionId
                    }
                },
                {
                    new: 'after',
                    session
                }
            );

            if (!technicienReserve) {
                const error = new Error(
                    'Vous avez déjà une mission active ou vous êtes indisponible'
                );
                error.statusCode = 409;
                throw error;
            }

            interventionAffectee = await Intervention.findOneAndUpdate(
                {
                    _id: interventionId,
                    statut: 'a_prendre_en_charge',
                    technicien: null
                },
                {
                    $set: {
                        statut: 'affectee',
                        technicien: userId
                    },
                    $push: {
                        historique: {
                            statut: 'affectee',
                            acteur: userId,
                            date: new Date()
                        }
                    }
                },
                {
                    new: true,
                    runValidators: true,
                    session
                }
            );

            if (!interventionAffectee) {
                const error = new Error(
                    'Cette intervention a déjà été prise en charge'
                );
                error.statusCode = 409;
                throw error;
            }
        });

        return interventionAffectee;

    } finally {
        await session.endSession();
    }
};


export const getTechnicienInterventions = async (userId) => {

    // 1. Vérifier que le technicien existe
    const technicien = await User.findById(userId);

    if (!technicien || technicien.role !== 'technicien') {
        throw new Error('Technicien introuvable');
    }

    // 2. Récupérer toutes les missions du technicien
    const missions = await Intervention.find({
        technicien: userId
    })
    .populate('client', 'firstname lastname email')
    .populate('site', 'name address')
    .populate('secteur', 'code label')
    .populate('technicien', 'firstname lastname')
    .sort({ createdAt: -1 });

    return missions;
};

