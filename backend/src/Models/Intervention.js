
import mongoose from 'mongoose';

const { Schema } = mongoose;


const historiqueSchema = new Schema({
    statut: {
        type: String,
        enum: ['a_prendre_en_charge', 'affectee', 'en_cours', 'terminee'],
        required: true
    },
    acteur: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});


const noteSchema = new Schema({
    texte: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 1000
    },
    auteur: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const interventionSchema = new Schema(
    {
        titre: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        client: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        site: {
            type: Schema.Types.ObjectId,
            ref: 'Site',
            required: true
        },

        secteur: {
            type: Schema.Types.ObjectId,
            ref: 'Secteur',
            required: true
        },

        technicien: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },

        location: {
            type: {
                type: String,
                enum: ['Point'],
                required: true
            },
            coordinates: {
                type: [Number],
                required: true
            }
        },

        statut: {
            type: String,
            enum: [
                'a_prendre_en_charge',
                'affectee',
                'en_cours',
                'terminee'  
            ],
            default: 'a_prendre_en_charge'
        },

        dateCloture: {
            type: Date,
            default: null
        },

        historique: {
            type: [historiqueSchema],
            default: []
        },

        notes: {
            type: [noteSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);


interventionSchema.index({ location: '2dsphere' });

const Intervention = mongoose.model('Intervention', interventionSchema);

export default Intervention;
