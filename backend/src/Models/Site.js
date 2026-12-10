
import mongoose from 'mongoose';


const pointSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point',
            required: true
        },

        coordinates: {
            type: [Number],
            required: true,
        }
    },
    { _id: false }
);


// 2. Site Schema
const SiteSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        address: {
            type: String,
            required: true,
            trim: true
        },

        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        secteur: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Secteur',
            required: true
        },

        localisation: {
            type: pointSchema,
            required: true
        }
    },
    {
        timestamps: true
    }
);


SiteSchema.index({ localisation: '2dsphere' });



const Site = mongoose.model('Site', SiteSchema);

export default Site;
