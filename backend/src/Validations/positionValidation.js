
import Joi from 'joi';

const positionSchema = Joi.object({
    type: Joi.string()
        .valid('Point')
        .required(),

    coordinates: Joi.array()
        .items(Joi.number().required())
        .length(2)
        .required()
        .custom((coordinates, helpers) => {

            const [longitude, latitude] = coordinates;

            if (longitude < -180 || longitude > 180) {
                return helpers.error('any.invalid');
            }

            if (latitude < -90 || latitude > 90) {
                return helpers.error('any.invalid');
            }

            return coordinates;
        })
});

export default positionSchema;
