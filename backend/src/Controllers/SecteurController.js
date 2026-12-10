
import * as service from '../Services/Secteur.service.js';



export const getAll = async(req, res, next) => {

    try{
        let active;

        if(req.query.active !== undefined){

            if(!['true', 'false'].includes(req.query.active)){
                return res.status(400).json({
                    success: false,
                    message: 'le filtrer active doit true ou false'
                });
            }
            active = req.query.active === 'true';
        }

        const secteurs = await service.getAllSecteurs(active);

        return res.status(200).json({
            success: true,
            message: 'les secteurs est recuperer ',
            count: secteurs.length,
            data: secteurs
        })

    }catch(err){
        next(err)
    }
}