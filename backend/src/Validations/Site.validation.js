import Joi from 'joi';

const SiteSchema = Joi.object({
    name: Joi.string().trim().required(),

    address: Joi.string().trim().required(),

    secteur: Joi.string().hex().length(24).required(),

    localisation: Joi.object({
        type: Joi.string().valid('Point').required(),
    
        coordinates: Joi.array()
            .items(Joi.number())
            .length(2).required()
            .custom((coordinates, helpers) => {
                const [longitude, latitude] = coordinates;

                if(longitude < -180 || longitude > 180){
                    return helpers.error('any.invalid');
                }
                if(latitude < -90 || latitude > 90){
                    return helpers.error('any.invalid');
                }
                return coordinates;
            })
    }).required()
}).required()

export default SiteSchema;