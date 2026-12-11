
import User from '../Models/User.js';

export const getMe = async (userId) => {

    const user = await User.findById(userId)
        .select('-password');

    if (!user) {
        const error = new Error('Utilisateur introuvable');
        error.statusCode = 404;
        throw error;
    }

    return user;
};

export const updateTechnicienPosition = async(technicienId, localisation) => {

    console.log('Localisation reçue:', localisation);
    const updatedUser  = await User.findOneAndUpdate(
        {
            _id: technicienId,
            role: 'technicien'
        },
        {
            $set: {
                localisation,
                positionUpdatedAt: new Date()
            }
        },
        {
            runValidators: true
        }
    ).select('-password');

    if(!updatedUser){
        const error = new Error("Technicien introuvable ");
        error.statusCode = 404;
        throw error;
    }
      console.log('Position enregistrée:', updatedUser.localisation);
}