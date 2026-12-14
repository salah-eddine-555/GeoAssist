
import mongoose from 'mongoose';

const secteurSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },

    label: {
      type: String,
      required: true,
      trim: true
    },
    zone : {
        type: {
            type: String,
            enum: ['Polygon', 'MultiPolygon'],
            required: true
        },
        coordinates: {
            type:  mongoose.Schema.Types.Mixed,
            required: true
        }
    },



    active: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const Secteur = mongoose.model('Secteur', secteurSchema);

export default Secteur;
