import Joi from 'joi';

const updateSiteValidation = Joi.object({

    name: Joi.string()
        .trim()
        .min(3)
        .max(100),

    address: Joi.string()
        .trim()
        .min(3)
        .max(200),

    secteur: Joi.string()
        .hex()
        .length(24),

    localisation: Joi.object({
        type: Joi.string()
            .valid('Point')
            .required(),

        coordinates: Joi.array()
            .items(Joi.number())
            .length(2)
            .required()
    })

}).min(1).unknown(false);

export default updateSiteValidation;