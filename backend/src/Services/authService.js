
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