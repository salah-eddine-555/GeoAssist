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
            required: true
        }
    },
    { _id: false }
);


const UserSchema = mongoose.Schema({

    firstname: {
        type: String,
        required: true,
        trim: true
    },
    lastname: {
         type: String,
        required: true,
        trim: true
    }, 
    email: {
         type: String,
        required: true,
        trim: true
    },
    password: {
        type: String, 
        required: true,
    },   
    role: {
        type: String,
        enum: ['client', 'technicien'],
        required: true
    },
    disponibilitie: {
        type: Boolean,
        default: function () {
            return this.role === 'technicien' ? false : undefined;
        }
    },

    localisation: {
        type: pointSchema,
        default: undefined
    },
        positionUpdatedAt: {
        type: Date,
        default: undefined
    },
    interventionActive: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Intervention',
        default: null
    }

})


const User  = mongoose.model("User", UserSchema);

export default User;