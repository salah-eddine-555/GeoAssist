
import * as siteService from '../Services/Site.service.js';

export const createSite = async (req, res, next) => {
    try {
        const clientId = req.user.userId;
        console.log(req.user.userId); 

        const newSite = await siteService.createSite(req.body, clientId);

        return res.status(201).json({
            success: true,
            message: 'Site créé avec succès',
            data: newSite
        });

    } catch (err) {
        next(err);
    }
};


export const getMySites = async (req, res, next) => {
    try {
        const clientId = req.user.userId;

        const sites = await siteService.getMySites(clientId);

        return res.status(200).json({
            success: true,
            message: 'Sites récupérés avec succès',
            count: sites.length,
            data: sites
        });

    } catch (err) {
        next(err);
    }
};

export const updateSite = async (req, res, next) => {
    try {

        const clientId = req.user.userId;
        const { id } = req.params;

        const updatedSite = await siteService.updateSite(
            id,
            req.body,
            clientId
        );

        return res.status(200).json({
            success: true,
            message: 'Site modifié avec succès',
            data: updatedSite
        });

    } catch (err) {
        next(err);
    }
};

