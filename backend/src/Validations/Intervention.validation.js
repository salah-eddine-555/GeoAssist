
import Joi from 'joi';

const createInterventionSchema = Joi.object({
    titre: Joi.string().trim().min(3).max(150).required(),

    description: Joi.string().trim().min(5).max(2000).required(),

    site: Joi.string().hex().length(24).required()
});

export default createInterventionSchema;