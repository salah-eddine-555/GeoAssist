import User from '../Models/User.js';
import {comparePassword} from '../utils/password.js';
import {cookieOptions} from '../Config/cookie.config.js';
import jwt from 'jsonwebtoken';
import * as service from '../Services/authService.js';

export const login = async(req, res) => {
    console.log("login");
    try{
            const {email, password} = req.body;

            const user = await User.findOne({email : email});
            if(!user){
                return res.status(404).json({success: false, message: 'user not found'});
            }
        
            const matchPassword = await comparePassword(password, user.password);
        
            if(!matchPassword){
                return res.status(401).json({
                    success: false,
                    message: 'password incorrect'
                }
                );
            }
            const payload = {
                userId: user._id,
                role: user.role,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email
            }
            const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '20m'});
           
            res.cookie('accessToken', token, cookieOptions);
        
             res.status(200).json(
                    {
                        success: true,
                        message: 'Login success',
                        user: user
                    }
                )
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

export const logout = async (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Logout success"
    });
};




export const getMe = async (req, res, next) => {
    try {

        const userId = req.user.userId;

        const user = await service.getMe(userId);

        return res.status(200).json({
            success: true,
            message: 'Profil utilisateur récupéré avec succès',
            data: user
        });

    } catch (error) {
        next(error);
    }
};

export const updateTechnicienPosition = async(req, res, next) => {

    try{
        console.log('body content', req.body.coordinates);
        const userId = req.user.userId;
        // const { localisation } = req.body;

       await service.updateTechnicienPosition(userId, req.body);

        return res.status(200).json({
            success: true,
            message: 'Position mis a jour  avec succes'
        })

    }catch(err){
        next(err)
    }
}
